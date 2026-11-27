import { clone } from './utils'

/**
 * mock 内存数据库。
 * 所有数据在浏览器内存中，刷新页面即恢复初始状态，不影响真实后端。
 */

export interface DbRow {
  [key: string]: any
}

/* ------------------------------------------------------------------ */
/* 公司 / 部门 / 职位                                                   */
/* ------------------------------------------------------------------ */

export const companies: DbRow[] = [
  { id: 1, shortName: '沙恒集团', name: '沙恒钢铁集团有限公司', pid: 0, tips: '集团总部', status: 1 },
  { id: 2, shortName: '沙恒钢铁', name: '沙恒钢铁有限公司', pid: 1, tips: '钢铁生产', status: 1 },
  { id: 3, shortName: '广州重工', name: '广州重工有限公司', pid: 1, tips: '重工制造', status: 1 },
  { id: 4, shortName: '沙恒贸易', name: '沙恒钢铁贸易有限公司', pid: 2, tips: '贸易公司', status: 0 },
]

export const depts: DbRow[] = [
  { id: 101, simpleName: '生产部', fullName: '生产制造部', pid: 0, ordinal: 1, tips: '', status: 1, companyId: 2 },
  { id: 102, simpleName: '炼钢车间', fullName: '炼钢车间', pid: 101, ordinal: 1, tips: '', status: 1, companyId: 2 },
  { id: 103, simpleName: '轧钢车间', fullName: '轧钢车间', pid: 101, ordinal: 2, tips: '', status: 1, companyId: 2 },
  { id: 104, simpleName: '销售部', fullName: '市场营销部', pid: 0, ordinal: 2, tips: '', status: 1, companyId: 2 },
  { id: 105, simpleName: '财务部', fullName: '财务部', pid: 0, ordinal: 3, tips: '', status: 1, companyId: 2 },
  { id: 106, simpleName: '生产部', fullName: '生产制造部', pid: 0, ordinal: 1, tips: '', status: 1, companyId: 3 },
  { id: 107, simpleName: '技术部', fullName: '技术研发部', pid: 0, ordinal: 2, tips: '', status: 1, companyId: 3 },
]

export const posts: DbRow[] = [
  { id: 201, fullName: '生产部经理', deptId: 101, pid: 0, companyId: 2, tips: '', status: 1 },
  { id: 202, fullName: '炼钢车间主任', deptId: 102, pid: 0, companyId: 2, tips: '', status: 1 },
  { id: 203, fullName: '炼钢工', deptId: 102, pid: 202, companyId: 2, tips: '', status: 1 },
  { id: 204, fullName: '轧钢车间主任', deptId: 103, pid: 0, companyId: 2, tips: '', status: 1 },
  { id: 205, fullName: '轧钢工', deptId: 103, pid: 204, companyId: 2, tips: '', status: 1 },
  { id: 206, fullName: '销售经理', deptId: 104, pid: 0, companyId: 2, tips: '', status: 1 },
  { id: 207, fullName: '销售专员', deptId: 104, pid: 206, companyId: 2, tips: '', status: 1 },
  { id: 208, fullName: '会计', deptId: 105, pid: 0, companyId: 2, tips: '', status: 1 },
  { id: 209, fullName: '生产主管', deptId: 106, pid: 0, companyId: 3, tips: '', status: 1 },
  { id: 210, fullName: '技术员', deptId: 107, pid: 0, companyId: 3, tips: '', status: 1 },
  { id: 211, fullName: '技术总监', deptId: 107, pid: 0, companyId: 3, tips: '', status: 1 },
]

/* ------------------------------------------------------------------ */
/* 用户 / 职员                                                         */
/* ------------------------------------------------------------------ */

export const users: DbRow[] = [
  { id: 1, account: 'admin', name: '张伟', sex: '男', phone: '13800000001', email: 'zhangwei@example.com', birthday: '1985-06-12 00:00:00', status: 1, avatar: '' },
  { id: 2, account: 'lina', name: '李娜', sex: '女', phone: '13800000002', email: 'lina@example.com', birthday: '1990-04-18 00:00:00', status: 1, avatar: '' },
  { id: 3, account: 'wangqiang', name: '王强', sex: '男', phone: '13800000003', email: 'wangqiang@example.com', birthday: '1993-09-05 00:00:00', status: 1, avatar: '' },
  { id: 4, account: 'zhaomin', name: '赵敏', sex: '女', phone: '13800000004', email: 'zhaomin@example.com', birthday: '1988-12-21 00:00:00', status: 1, avatar: '' },
  { id: 5, account: 'sunhao', name: '孙浩', sex: '男', phone: '13800000005', email: 'sunhao@example.com', birthday: '1982-07-30 00:00:00', status: 1, avatar: '' },
  { id: 6, account: 'zhoujing', name: '周静', sex: '女', phone: '13800000006', email: 'zhoujing@example.com', birthday: '1995-01-15 00:00:00', status: 0, avatar: '' },
  { id: 7, account: 'wulei', name: '吴磊', sex: '男', phone: '13800000007', email: 'wulei@example.com', birthday: '1996-11-08 00:00:00', status: 1, avatar: '' },
  { id: 8, account: 'zhengshuang', name: '郑爽', sex: '女', phone: '13800000008', email: 'zhengshuang@example.com', birthday: '1992-03-26 00:00:00', status: 1, avatar: '' },
  { id: 9, account: 'chenchen', name: '陈晨', sex: '男', phone: '13800000009', email: 'chenchen@example.com', birthday: '1994-08-03 00:00:00', status: 1, avatar: '' },
  { id: 10, account: 'liufang', name: '刘芳', sex: '女', phone: '13800000010', email: 'liufang@example.com', birthday: '1991-05-11 00:00:00', status: 1, avatar: '' },
  { id: 11, account: 'qiansan', name: '钱三', sex: '男', phone: '13800000011', email: 'qiansan@example.com', birthday: '1987-10-19 00:00:00', status: 1, avatar: '' },
  { id: 12, account: 'yisi', name: '易思', sex: '女', phone: '13800000012', email: 'yisi@example.com', birthday: '1997-02-14 00:00:00', status: 1, avatar: '' },
]

export const employees: DbRow[] = [
  { id: 301, userId: 1, roleId: 3, companyId: 2, deptId: 101, postId: 201, jobNumber: 'E0001', jobStatus: 1, trialPeriod: 3, dateJoined: '2019-03-01 00:00:00', dateLeft: null, status: 1 },
  { id: 302, userId: 2, roleId: 2, companyId: 2, deptId: 104, postId: 206, jobNumber: 'E0002', jobStatus: 1, trialPeriod: 3, dateJoined: '2021-05-10 00:00:00', dateLeft: null, status: 1 },
  { id: 303, userId: 3, roleId: 2, companyId: 2, deptId: 102, postId: 202, jobNumber: 'E0003', jobStatus: 0, trialPeriod: 3, dateJoined: '2024-02-01 00:00:00', dateLeft: null, status: 1 },
  { id: 304, userId: 4, roleId: 1, companyId: 2, deptId: 105, postId: 208, jobNumber: 'E0004', jobStatus: 1, trialPeriod: 3, dateJoined: '2020-08-15 00:00:00', dateLeft: null, status: 1 },
  { id: 305, userId: 5, roleId: 2, companyId: 2, deptId: 103, postId: 204, jobNumber: 'E0005', jobStatus: 1, trialPeriod: 3, dateJoined: '2018-11-20 00:00:00', dateLeft: null, status: 1 },
  { id: 306, userId: 6, roleId: 1, companyId: 3, deptId: 106, postId: 209, jobNumber: 'E0006', jobStatus: 2, trialPeriod: 3, dateJoined: '2020-01-06 00:00:00', dateLeft: '2024-01-31 00:00:00', status: 0 },
  { id: 307, userId: 7, roleId: 1, companyId: 3, deptId: 107, postId: 210, jobNumber: 'E0007', jobStatus: 0, trialPeriod: 3, dateJoined: '2024-06-03 00:00:00', dateLeft: null, status: 1 },
  { id: 308, userId: 8, roleId: 1, companyId: 2, deptId: 104, postId: 207, jobNumber: 'E0008', jobStatus: 3, trialPeriod: 3, dateJoined: '2021-09-01 00:00:00', dateLeft: '2023-09-30 00:00:00', status: 0 },
]

export const employeeRoles: DbRow[] = [
  { id: 1, level: 1, name: '普通员工', ordinal: 1, tips: '普通员工' },
  { id: 2, level: 2, name: '部门主管', ordinal: 2, tips: '部门主管' },
  { id: 3, level: 3, name: '系统管理员', ordinal: 3, tips: '系统管理员' },
]

/* ------------------------------------------------------------------ */
/* 菜单 / 权限                                                          */
/* ------------------------------------------------------------------ */

interface MenuButtonOptions {
  id: number
  name: string
  code: string
  url: string
  pCode: number
  blocPermission?: boolean
}

const button = (options: MenuButtonOptions): DbRow => ({
  id: options.id,
  name: options.name,
  code: options.code,
  icon: '',
  component: '',
  ordinal: options.id % 100,
  pCode: options.pCode,
  isMenu: false,
  isOpen: false,
  hidden: false,
  status: 1,
  url: options.url,
  blocPermission: !!options.blocPermission,
})

export const menus: DbRow[] = [
  // 系统管理
  { id: 1, name: '系统管理', code: 'sys', icon: 'mdi:cog-outline', component: '', ordinal: 1, pCode: 0, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/sys', blocPermission: false },
  { id: 11, name: '公司管理', code: 'company', icon: 'mdi:office-building-outline', component: '/views/usr/company.vue', ordinal: 1, pCode: 1, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/company', blocPermission: false },
  button({ id: 111, name: '新增公司', code: 'company:add', url: '/company/add', pCode: 11 }),
  button({ id: 112, name: '编辑公司', code: 'company:edit', url: '/company/edit', pCode: 11 }),
  button({ id: 113, name: '删除公司', code: 'company:delete', url: '/company/delete', pCode: 11 }),
  { id: 12, name: '部门管理', code: 'dept', icon: 'mdi:badge-account-outline', component: '/views/usr/deptment.vue', ordinal: 2, pCode: 1, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/dept', blocPermission: false },
  button({ id: 121, name: '新增部门', code: 'dept:add', url: '/dept/add', pCode: 12 }),
  button({ id: 122, name: '编辑部门', code: 'dept:edit', url: '/dept/edit', pCode: 12 }),
  button({ id: 123, name: '删除部门', code: 'dept:delete', url: '/dept/delete', pCode: 12 }),
  { id: 13, name: '职位管理', code: 'post', icon: 'mdi:badge-account-outline', component: '/views/usr/post.vue', ordinal: 3, pCode: 1, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/post', blocPermission: false },
  button({ id: 131, name: '新增职位', code: 'post:add', url: '/post/add', pCode: 13 }),
  button({ id: 132, name: '编辑职位', code: 'post:edit', url: '/post/edit', pCode: 13 }),
  { id: 14, name: '职员管理', code: 'employee', icon: 'mdi:account-group-outline', component: '/views/usr/employee.vue', ordinal: 4, pCode: 1, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/employee', blocPermission: false },
  button({ id: 141, name: '新增职员', code: 'employee:add', url: '/employee/add', pCode: 14 }),
  button({ id: 142, name: '编辑职员', code: 'employee:edit', url: '/employee/edit', pCode: 14 }),
  button({ id: 143, name: '删除职员', code: 'employee:delete', url: '/employee/delete', pCode: 14 }),
  { id: 15, name: '菜单管理', code: 'menu', icon: 'mdi:menu-open', component: '/views/usr/menu.vue', ordinal: 5, pCode: 1, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/menu', blocPermission: false },
  button({ id: 151, name: '新增菜单', code: 'menu:add', url: '/menu/add', pCode: 15 }),
  button({ id: 152, name: '编辑菜单', code: 'menu:edit', url: '/menu/edit', pCode: 15 }),
  { id: 16, name: '用户管理', code: 'user', icon: 'mdi:account-circle-outline', component: '/views/usr/user.vue', ordinal: 6, pCode: 1, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/user', blocPermission: false },
  button({ id: 161, name: '新增用户', code: 'user:add', url: '/user/add', pCode: 16 }),
  button({ id: 162, name: '编辑用户', code: 'user:edit', url: '/user/edit', pCode: 16 }),
  button({ id: 163, name: '删除用户', code: 'user:delete', url: '/user/delete', pCode: 16 }),

  // 仓储管理
  { id: 2, name: '仓储管理', code: 'whse', icon: 'mdi:warehouse', component: '', ordinal: 2, pCode: 0, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/whse', blocPermission: false },
  { id: 21, name: '货品管理', code: 'wmsgoods', icon: 'mdi:package-variant-closed', component: '/views/whse/wmsgoods.vue', ordinal: 1, pCode: 2, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/wmsgoods', blocPermission: false },
  button({ id: 211, name: '新增货品', code: 'wmsgoods:add', url: '/wmsgoods/add', pCode: 21, blocPermission: true }),
  { id: 22, name: '货品类型', code: 'goodstype', icon: 'mdi:shape-outline', component: '/views/whse/goodsType.vue', ordinal: 2, pCode: 2, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/goodstype', blocPermission: false },
  button({ id: 221, name: '新增货品类型', code: 'goodstype:add', url: '/goodstype/add', pCode: 22, blocPermission: true }),
  button({ id: 222, name: '编辑货品类型', code: 'goodstype:edit', url: '/goodstype/edit', pCode: 22 }),
  button({ id: 223, name: '删除货品类型', code: 'goodstype:del', url: '/goodstype/del', pCode: 22 }),
  { id: 23, name: '钢材产品', code: 'steelproduct', icon: 'mdi:layers-outline', component: '/views/whse/steelproduct.vue', ordinal: 3, pCode: 2, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/steelproduct', blocPermission: false },
  button({ id: 231, name: '新增钢材产品', code: 'steelproduct:add', url: '/steelproduct/add', pCode: 23, blocPermission: true }),
  button({ id: 232, name: '编辑钢材产品', code: 'steelproduct:edit', url: '/steelproduct/edit', pCode: 23 }),
  button({ id: 233, name: '删除钢材产品', code: 'steelproduct:delete', url: '/steelproduct/delete', pCode: 23 }),
  { id: 24, name: '钢材厂家', code: 'steelmill', icon: 'mdi:factory', component: '/views/whse/steelmill.vue', ordinal: 4, pCode: 2, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/steelmill', blocPermission: false },
  button({ id: 241, name: '新增钢材厂家', code: 'steelmill:add', url: '/steelmill/add', pCode: 24, blocPermission: true }),
  button({ id: 242, name: '编辑钢材厂家', code: 'steelmill:edit', url: '/steelmill/edit', pCode: 24 }),
  button({ id: 243, name: '删除钢材厂家', code: 'steelmill:delete', url: '/steelmill/delete', pCode: 24 }),
  { id: 25, name: '钢材牌号', code: 'steelgrade', icon: 'mdi:format-list-numbered', component: '/views/whse/steelgrade.vue', ordinal: 5, pCode: 2, isMenu: true, isOpen: true, hidden: false, status: 1, url: '/steelgrade', blocPermission: false },
  button({ id: 251, name: '新增钢材牌号', code: 'steelgrade:add', url: '/steelgrade/add', pCode: 25, blocPermission: true }),
  button({ id: 252, name: '编辑钢材牌号', code: 'steelgrade:edit', url: '/steelgrade/edit', pCode: 25 }),
  button({ id: 253, name: '删除钢材牌号', code: 'steelgrade:delete', url: '/steelgrade/delete', pCode: 25 }),
]

/** 每个职位已授权的菜单 id 集合 */
export const postMenuIds: Record<number, number[]> = {}

export function allMenuIds(): number[] {
  return menus.map((menu) => menu.id)
}

/* ------------------------------------------------------------------ */
/* 仓储基础数据                                                        */
/* ------------------------------------------------------------------ */

export const goodsTypes: DbRow[] = [
  { id: 1, name: '热轧卷板', code: 'HRC', ordinal: 1, steel: true, processing: true, company: 2 },
  { id: 2, name: '冷轧卷板', code: 'CRC', ordinal: 2, steel: true, processing: true, company: 2 },
  { id: 3, name: '螺纹钢', code: 'REBAR', ordinal: 3, steel: true, processing: true, company: 2 },
  { id: 4, name: 'H型钢', code: 'HBEAM', ordinal: 4, steel: true, processing: false, company: 3 },
  { id: 5, name: '镀锌板', code: 'GI', ordinal: 5, steel: true, processing: true, company: 2 },
  { id: 6, name: '中厚板', code: 'PLATE', ordinal: 6, steel: true, processing: false, company: 3 },
  { id: 7, name: '不锈钢卷', code: 'SUS', ordinal: 7, steel: true, processing: true, company: 3 },
  { id: 8, name: '彩涂板', code: 'COLOR', ordinal: 8, steel: false, processing: false, company: 2 },
  { id: 9, name: '钢管', code: 'PIPE', ordinal: 9, steel: false, processing: false, company: 3 },
  { id: 10, name: '钢坯', code: 'BILLET', ordinal: 10, steel: true, processing: false, company: 2 },
  { id: 11, name: '废钢', code: 'SCRAP', ordinal: 11, steel: false, processing: false, company: 3 },
  { id: 12, name: '耐火材料', code: 'REFRACTORY', ordinal: 12, steel: false, processing: false, company: 2 },
]

export const steelProducts: DbRow[] = [
  { id: 1, name: '热轧板卷', code: 'HRC', density: 7.85, company: 2 },
  { id: 2, name: '冷轧板卷', code: 'CRC', density: 7.85, company: 2 },
  { id: 3, name: '螺纹钢', code: 'REBAR', density: 7.85, company: 2 },
  { id: 4, name: 'H型钢', code: 'HBEAM', density: 7.85, company: 3 },
  { id: 5, name: '镀锌板', code: 'GI', density: 7.85, company: 2 },
  { id: 6, name: '中厚板', code: 'PLATE', density: 7.85, company: 3 },
]

export const steelMills: DbRow[] = [
  { id: 1, name: '宝武钢铁集团', simpleName: '宝武', code: 'BAOWU', company: 2 },
  { id: 2, name: '鞍钢集团', simpleName: '鞍钢', code: 'ANGANG', company: 2 },
  { id: 3, name: '沙钢集团', simpleName: '沙钢', code: 'SHAGANG', company: 2 },
  { id: 4, name: '首钢集团', simpleName: '首钢', code: 'SHOUGANG', company: 3 },
  { id: 5, name: '河钢集团', simpleName: '河钢', code: 'HEGANG', company: 3 },
  { id: 6, name: '武汉钢铁', simpleName: '武钢', code: 'WISCO', company: 2 },
  { id: 7, name: '马钢集团', simpleName: '马钢', code: 'MAGANG', company: 3 },
  { id: 8, name: '太钢集团', simpleName: '太钢', code: 'TAIGANG', company: 3 },
]

export const steelGrades: DbRow[] = [
  { id: 1, productId: 1, name: 'Q235B', code: 'Q235B', uses: '建筑结构', company: 2 },
  { id: 2, productId: 1, name: 'Q355B', code: 'Q355B', uses: '桥梁结构', company: 2 },
  { id: 3, productId: 2, name: 'SPCC', code: 'SPCC', uses: '家电外壳', company: 2 },
  { id: 4, productId: 2, name: 'SPCD', code: 'SPCD', uses: '冲压件', company: 2 },
  { id: 5, productId: 3, name: 'HRB400E', code: 'HRB400E', uses: '建筑钢筋', company: 2 },
  { id: 6, productId: 3, name: 'HRB500E', code: 'HRB500E', uses: '高强度钢筋', company: 2 },
  { id: 7, productId: 4, name: 'Q345B', code: 'Q345B', uses: '结构件', company: 3 },
  { id: 8, productId: 4, name: 'S355JR', code: 'S355JR', uses: '机械结构', company: 3 },
  { id: 9, productId: 5, name: 'DX51D', code: 'DX51D', uses: '镀锌板', company: 2 },
  { id: 10, productId: 6, name: 'Q235C', code: 'Q235C', uses: '中厚板', company: 3 },
  { id: 11, productId: 1, name: 'Q355D', code: 'Q355D', uses: '低温结构', company: 2 },
  { id: 12, productId: 1, name: 'SS400', code: 'SS400', uses: '通用结构', company: 2 },
]

export const goods: DbRow[] = [
  { id: 1, steelMill: 1, steelProduct: 1, steelGrade: 1, company: 2, thickness: 5.5, width: 1500, length: 3000, profileTips: '热轧卷板', safetyStock: 10 },
  { id: 2, steelMill: 1, steelProduct: 1, steelGrade: 2, company: 2, thickness: 6, width: 1500, length: 3000, profileTips: '热轧卷板', safetyStock: 12 },
  { id: 3, steelMill: 2, steelProduct: 1, steelGrade: 11, company: 2, thickness: 8, width: 1800, length: 4000, profileTips: '热轧卷板', safetyStock: 8 },
  { id: 4, steelMill: 3, steelProduct: 2, steelGrade: 3, company: 2, thickness: 3, width: 1250, length: 2500, profileTips: '冷轧卷板', safetyStock: 15 },
  { id: 5, steelMill: 4, steelProduct: 2, steelGrade: 4, company: 3, thickness: 2.5, width: 1250, length: 2500, profileTips: '冷轧卷板', safetyStock: 20 },
  { id: 6, steelMill: 5, steelProduct: 3, steelGrade: 5, company: 3, thickness: 10, width: 200, length: 9000, profileTips: '螺纹钢', safetyStock: 30 },
  { id: 7, steelMill: 6, steelProduct: 3, steelGrade: 6, company: 2, thickness: 12, width: 250, length: 9000, profileTips: '螺纹钢', safetyStock: 25 },
  { id: 8, steelMill: 1, steelProduct: 4, steelGrade: 7, company: 2, thickness: 15, width: 300, length: 12000, profileTips: 'H型钢', safetyStock: 6 },
  { id: 9, steelMill: 2, steelProduct: 4, steelGrade: 8, company: 2, thickness: 18, width: 350, length: 12000, profileTips: 'H型钢', safetyStock: 5 },
  { id: 10, steelMill: 3, steelProduct: 5, steelGrade: 9, company: 2, thickness: 1.2, width: 1250, length: 2500, profileTips: '镀锌板', safetyStock: 18 },
  { id: 11, steelMill: 4, steelProduct: 6, steelGrade: 10, company: 3, thickness: 25, width: 2000, length: 8000, profileTips: '中厚板', safetyStock: 9 },
  { id: 12, steelMill: 5, steelProduct: 1, steelGrade: 12, company: 3, thickness: 4.5, width: 1500, length: 3000, profileTips: '热轧卷板', safetyStock: 11 },
]

/* ------------------------------------------------------------------ */
/* 通用工具                                                            */
/* ------------------------------------------------------------------ */

/** 将扁平集合按父字段组装成树，子节点字段名可指定（items / menuTree） */
export function treeify<T extends DbRow>(
  list: T[],
  parentField: string,
  childField: string
): any[] {
  const sorted = list
    .slice()
    .sort((a, b) => (Number(a.ordinal) || 0) - (Number(b.ordinal) || 0))
  const nodes = clone(sorted).map((item) => Object.assign({}, item, { [childField]: [] as any[] }))
  const byId = new Map<any, any>()
  nodes.forEach((node) => byId.set(node.id, node))
  const roots: any[] = []
  nodes.forEach((node) => {
    const parentId = node[parentField]
    const parent = byId.get(parentId)
    if (parentId && parent) parent[childField].push(node)
    else roots.push(node)
  })
  return roots
}

export const companyTree = () => treeify(companies, 'pid', 'items')

export const deptTree = (companyId: any) =>
  treeify(
    depts.filter((item) => Number(item.companyId) === Number(companyId)),
    'pid',
    'items'
  )

export const postTree = (deptId: any) =>
  treeify(
    posts.filter((item) => Number(item.deptId) === Number(deptId)),
    'pid',
    'items'
  )

export const menuTree = () =>
  treeify(
    menus.filter((item) => item.status === 1),
    'pCode',
    'menuTree'
  )

/* ------------------------------------------------------------------ */
/* 视图数据组装                                                        */
/* ------------------------------------------------------------------ */

const findName = (list: DbRow[], id: any, field = 'name') =>
  list.find((item) => Number(item.id) === Number(id))?.[field] ?? ''

export function employeeRows(): DbRow[] {
  return employees.map((item) => ({
    ...clone(item),
    companyName: findName(companies, item.companyId, 'name'),
    deptName: findName(depts, item.deptId, 'fullName'),
    postName: findName(posts, item.postId, 'fullName'),
    userName: findName(users, item.userId, 'name'),
  }))
}

export function steelGradeRows(): DbRow[] {
  return steelGrades.map((item) => ({
    ...clone(item),
    productIdText: findName(steelProducts, item.productId, 'name'),
  }))
}

export function goodsRows(): DbRow[] {
  return goods.map((item) => ({
    ...clone(item),
    steelMillText: findName(steelMills, item.steelMill, 'name'),
    steelProductText: findName(steelProducts, item.steelProduct, 'name'),
    steelGradeText: findName(steelGrades, item.steelGrade, 'name'),
    companyText: findName(companies, item.company, 'name'),
    specs: `${item.thickness ?? ''}*${item.width ?? ''}*${item.length ?? ''}`,
  }))
}

export function userRows(): DbRow[] {
  return clone(users)
}

export const nextEmployeeId = () => employees.reduce((max, item) => Math.max(max, item.id || 0), 0) + 1
