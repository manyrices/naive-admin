<template>
    <div class="home">
        <n-spin :show="loading">
            <n-space vertical size="large">
                <!-- 欢迎区 -->
                <n-card class="welcome" :bordered="false">
                    <div class="welcome-inner">
                        <div class="welcome-left">
                            <div class="avatar">
                                <Icon icon="mdi:account-circle" />
                            </div>
                            <div class="welcome-text">
                                <div class="greeting">{{ greeting }}，{{ useApp.name }}</div>
                                <div class="sub">{{ useApp.companyName }} · {{ useApp.account }}</div>
                                <div class="date">{{ today }}</div>
                            </div>
                        </div>
                        <n-space class="welcome-tags">
                            <n-tag type="success" round :bordered="false">
                                <template #icon>
                                    <Icon icon="mdi:check-circle-outline" />
                                </template>
                                系统运行正常
                            </n-tag>
                            <n-tag type="info" round :bordered="false">
                                <template #icon>
                                    <Icon icon="mdi:flask-outline" />
                                </template>
                                开发环境 Mock
                            </n-tag>
                        </n-space>
                    </div>
                </n-card>

                <!-- 数据概览 -->
                <n-grid responsive="screen" cols="2 s:3 l:6" :x-gap="16" :y-gap="16">
                    <n-gi v-for="item in statCards" :key="item.label">
                        <n-card hoverable :bordered="false" class="stat-card" @click="go(item.path)">
                            <div class="stat-inner">
                                <div class="stat-icon"
                                    :style="{ color: item.color, backgroundColor: item.color + '1a' }">
                                    <Icon :icon="item.icon" />
                                </div>
                                <div>
                                    <div class="stat-value">{{ item.value }}</div>
                                    <div class="stat-label">{{ item.label }}</div>
                                </div>
                            </div>
                        </n-card>
                    </n-gi>
                </n-grid>

                <!-- 最近货品 + 快捷入口 -->
                <n-grid responsive="screen" cols="1 l:3" :x-gap="16" :y-gap="16">
                    <n-gi span="1 l:2">
                        <n-card title="最近货品" :bordered="false" class="panel">
                            <template #header-extra>
                                <n-button text type="primary" @click="go('/wmsgoods')">查看全部</n-button>
                            </template>
                            <n-data-table :columns="goodsColumns" :data="recentGoods" :bordered="false" size="small"
                                :row-key="(row: any) => row.id" />
                        </n-card>
                    </n-gi>
                    <n-gi>
                        <n-card title="快捷入口" :bordered="false" class="panel">
                            <n-space vertical size="small">
                                <n-button v-for="link in quickLinks" :key="link.path" quaternary block class="link-btn"
                                    @click="go(link.path)">
                                    <template #icon>
                                        <Icon :icon="link.icon" />
                                    </template>
                                    {{ link.label }}
                                </n-button>
                            </n-space>
                        </n-card>
                    </n-gi>
                </n-grid>
            </n-space>
        </n-spin>
    </div>
</template>

<script lang="ts" setup>
defineOptions({
    name: '/home'
})
import { computed, onMounted, reactive, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useAppStore } from '@/stores/app'
import { companyList } from '@/api/usr/company'
import { employeeList } from '@/api/usr/employee'
import { userList } from '@/api/usr/usr'
import { getWmsgoods } from '@/api/whse/wmsgood'
import { getSteelgradeList } from '@/api/whse/steelgrade'
import { getSteelmillList } from '@/api/whse/steelmill'

const useApp = useAppStore()
const loading = ref(true)
const recentGoods = ref<any[]>([])
const stats = reactive({
    company: 0,
    employee: 0,
    user: 0,
    goods: 0,
    grade: 0,
    mill: 0
})

// 问候语
const greeting = computed(() => {
    const hour = new Date().getHours()
    if (hour < 6) return '夜深了'
    if (hour < 9) return '早上好'
    if (hour < 12) return '上午好'
    if (hour < 14) return '中午好'
    if (hour < 18) return '下午好'
    return '晚上好'
})
const today = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
})

// 统计卡片
const statCards = computed(() => [
    { label: '公司总数', value: stats.company, icon: 'mdi:office-building-outline', color: '#2080f0', path: '/company' },
    { label: '职员总数', value: stats.employee, icon: 'mdi:account-group-outline', color: '#18a058', path: '/employee' },
    { label: '系统用户', value: stats.user, icon: 'mdi:account-circle-outline', color: '#8a2be2', path: '/user' },
    { label: '货品总数', value: stats.goods, icon: 'mdi:package-variant-closed', color: '#f0a020', path: '/wmsgoods' },
    { label: '钢材牌号', value: stats.grade, icon: 'mdi:format-list-numbered', color: '#d03050', path: '/steelgrade' },
    { label: '钢材厂家', value: stats.mill, icon: 'mdi:factory', color: '#0ea5e9', path: '/steelmill' }
])

// 快捷入口
const quickLinks = [
    { label: '货品管理', icon: 'mdi:package-variant-closed', path: '/wmsgoods' },
    { label: '货品类型', icon: 'mdi:shape-outline', path: '/goodstype' },
    { label: '钢材牌号', icon: 'mdi:format-list-numbered', path: '/steelgrade' },
    { label: '职员管理', icon: 'mdi:account-group-outline', path: '/employee' },
    { label: '用户管理', icon: 'mdi:account-circle-outline', path: '/user' },
    { label: '公司管理', icon: 'mdi:office-building-outline', path: '/company' }
]

const goodsColumns = [
    { title: '钢厂', key: 'steelMillText' },
    { title: '钢材类别', key: 'steelProductText' },
    { title: '钢材牌号', key: 'steelGradeText' },
    { title: '规格(厚*宽*长)', key: 'specs' },
    { title: '安全库存', key: 'safetyStock', width: 100 }
]

// 统计公司树节点数量
const countTree = (list: any[]): number =>
    list.reduce((total, node) => total + 1 + (node.items?.length ? countTree(node.items) : 0), 0)

const go = (path: string) => useApp.changePage(path)

onMounted(async () => {
    const [companiesRes, employeesRes, usersRes, goodsRes, gradesRes, millsRes] = await Promise.all([
        companyList().catch(() => null),
        employeeList({ pageIndex: 1, pageSize: 1 }).catch(() => null),
        userList({ pageIndex: 1, pageSize: 1 }).catch(() => null),
        getWmsgoods({ pageIndex: 1, pageSize: 5 }).catch(() => null),
        getSteelgradeList({ pageIndex: 1, pageSize: 1, name: '', company: 0 }).catch(() => null),
        getSteelmillList({ pageSize: 1 }).catch(() => null)
    ])
    if (companiesRes) stats.company = countTree(companiesRes.data)
    if (employeesRes) stats.employee = employeesRes.data.totalCount
    if (usersRes) stats.user = usersRes.data.totalCount
    if (gradesRes) stats.grade = gradesRes.data.totalCount
    if (millsRes) stats.mill = millsRes.data.totalCount
    if (goodsRes) {
        stats.goods = goodsRes.data.totalCount
        recentGoods.value = goodsRes.data.items
    }
    loading.value = false
})
</script>

<style lang="scss" scoped>
.home {
    padding: 4px;
}

.welcome {
    border-radius: 12px;
    background: linear-gradient(135deg, #f0f9f4 0%, #eef4ff 100%);

    .welcome-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
    }

    .welcome-left {
        display: flex;
        align-items: center;
        gap: 16px;
    }

    .avatar {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        color: #fff;
        font-size: 38px;
        background: linear-gradient(135deg, #18a058, #2080f0);
    }

    .greeting {
        font-size: 22px;
        font-weight: 600;
        line-height: 1.3;
    }

    .sub {
        margin-top: 4px;
        color: #666;
        font-size: 14px;
    }

    .date {
        margin-top: 2px;
        color: #999;
        font-size: 12px;
    }
}

.stat-card {
    height: 100%;
    border-radius: 12px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
    }

    .stat-inner {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .stat-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        border-radius: 12px;
        font-size: 26px;
    }

    .stat-value {
        font-size: 26px;
        font-weight: 600;
        line-height: 1.2;
    }

    .stat-label {
        margin-top: 2px;
        color: #888;
        font-size: 13px;
    }
}

.panel {
    height: 100%;
    border-radius: 12px;
}

.link-btn {
    justify-content: flex-start;
}

@media (max-width: 640px) {
    .welcome .greeting {
        font-size: 18px;
    }

    .welcome .avatar {
        width: 52px;
        height: 52px;
        font-size: 30px;
    }
}
</style>
