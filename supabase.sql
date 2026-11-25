-- ขายไว POS: วางทั้งหมดใน Supabase > SQL Editor แล้วกด Run (รันซ้ำได้ ไม่เสียหาย)

-- ========== ข้อมูลร้าน: เมนู บิล ออเดอร์ครัว ==========
create table if not exists public.docs (
  shop_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  path text not null,
  data jsonb not null,
  day text,
  status text,
  u bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (shop_id, path)
);
create index if not exists docs_day on public.docs (shop_id, day);
create index if not exists docs_status on public.docs (shop_id, status);
alter table public.docs enable row level security;
drop policy if exists "own shop only" on public.docs;
create policy "own shop only" on public.docs for all to authenticated
  using (shop_id = auth.uid()) with check (shop_id = auth.uid());

-- ถ้าสองเครื่องแก้พร้อมกัน เก็บอันที่ใหม่กว่า
create or replace function public.docs_keep_newest() returns trigger language plpgsql as $$
begin
  if new.u < old.u then return old; end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists docs_newest on public.docs;
create trigger docs_newest before update on public.docs for each row execute function public.docs_keep_newest();

-- ========== QR สั่งอาหารที่โต๊ะ ==========
create table if not exists public.orders_in (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references auth.users(id) on delete cascade,
  table_no int not null,
  items jsonb not null,
  note text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
create index if not exists orders_in_shop on public.orders_in (shop_id, status, created_at);
alter table public.orders_in enable row level security;
drop policy if exists "owner reads orders" on public.orders_in;
create policy "owner reads orders" on public.orders_in for select to authenticated using (shop_id = auth.uid());
drop policy if exists "owner updates orders" on public.orders_in;
create policy "owner updates orders" on public.orders_in for update to authenticated using (shop_id = auth.uid()) with check (shop_id = auth.uid());

-- ลูกค้าอ่านเมนูได้เฉพาะร้านที่เปิด QR (ไม่เห็นข้อมูลอื่นของร้าน)
create or replace function public.public_menu(p_shop uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select data from public.docs
  where shop_id = p_shop and path = 'public/menu' and coalesce((data->>'qr')::boolean, false)
$$;

-- ลูกค้าส่งออเดอร์ได้เฉพาะเมื่อรหัสโต๊ะถูกต้อง และจำกัดจำนวนกันสแปม
create or replace function public.submit_order(p_shop uuid, p_table int, p_code text, p_items jsonb, p_note text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_code text; v_id uuid; v_recent int;
begin
  if not exists (select 1 from docs where shop_id = p_shop and path = 'public/menu' and coalesce((data->>'qr')::boolean, false)) then
    raise exception 'ร้านปิดรับออเดอร์ทาง QR';
  end if;
  select data->'codes'->>(p_table::text) into v_code from docs where shop_id = p_shop and path = 'pos/config';
  if v_code is null or v_code <> p_code then raise exception 'QR ไม่ถูกต้อง กรุณาสแกนใหม่'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 40 then
    raise exception 'รายการไม่ถูกต้อง';
  end if;
  select count(*) into v_recent from orders_in where shop_id = p_shop and table_no = p_table and created_at > now() - interval '10 minutes';
  if v_recent >= 15 then raise exception 'ส่งออเดอร์ถี่เกินไป กรุณาเรียกพนักงาน'; end if;
  insert into orders_in (shop_id, table_no, items, note) values (p_shop, p_table, p_items, left(coalesce(p_note, ''), 200)) returning id into v_id;
  return v_id;
end $$;
grant execute on function public.public_menu(uuid) to anon, authenticated;
grant execute on function public.submit_order(uuid, int, text, jsonb, text) to anon, authenticated;

-- ========== สรุปยอดเข้า LINE ==========
create table if not exists public.line_links (
  shop_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  code text,
  line_user_id text,
  updated_at timestamptz not null default now()
);
alter table public.line_links enable row level security;
drop policy if exists "own line link" on public.line_links;
create policy "own line link" on public.line_links for all to authenticated
  using (shop_id = auth.uid()) with check (shop_id = auth.uid());

-- ========== ตรวจสลิปซ้ำ (สลิปเดียวใช้ได้ครั้งเดียว ทุกร้าน) ==========
create table if not exists public.slips (
  trans_ref text primary key,
  shop_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  bill_id text,
  amount numeric,
  created_at timestamptz not null default now()
);
alter table public.slips enable row level security;
drop policy if exists "own slips" on public.slips;
create policy "own slips" on public.slips for all to authenticated
  using (shop_id = auth.uid()) with check (shop_id = auth.uid());

-- ========== รูปเมนู ==========
insert into storage.buckets (id, name, public) values ('menu', 'menu', true) on conflict (id) do nothing;
drop policy if exists "menu upload own folder" on storage.objects;
create policy "menu upload own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'menu' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "menu update own folder" on storage.objects;
create policy "menu update own folder" on storage.objects for update to authenticated
  using (bucket_id = 'menu' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "menu delete own folder" on storage.objects;
create policy "menu delete own folder" on storage.objects for delete to authenticated
  using (bucket_id = 'menu' and (storage.foldername(name))[1] = auth.uid()::text);

-- ========== realtime: ทุกเครื่องเด้งข้อมูลทันที ==========
do $$ begin alter publication supabase_realtime add table public.docs; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.orders_in; exception when duplicate_object then null; end $$;
