import Home from "@/views/home.vue";
import Login from "@/views/login.vue";
import Company from "@/views/usr/company.vue";
import Deptment from "@/views/usr/deptment.vue";
import Employee from "@/views/usr/employee.vue";
import Menu from "@/views/usr/menu.vue";
import Post from "@/views/usr/post.vue";
import User from "@/views/usr/user.vue";
import GoodsType from "@/views/whse/goodsType.vue";
import Steelgrade from "@/views/whse/steelgrade.vue";
import Steelmill from "@/views/whse/steelmill.vue";
import SteelProduct from "@/views/whse/steelproduct.vue";
import Wmsgoods from "@/views/whse/wmsgoods.vue";

export default [
    // 动态字段以冒号开始
    { path: '/', redirect: '/home' },
    { path: '/home', component: Home },
    { path: '/login', component: Login },
    { path: '/company', component: Company },
    { path: '/dept', component: Deptment },
    { path: '/employee', component: Employee },
    { path: '/menu', component: Menu },
    { path: '/post', component: Post },
    { path: '/user', component: User },
    // whse
    { path: '/wmsgoods', component: Wmsgoods },
    { path: '/goodstype', component: GoodsType },
    { path: '/steelproduct', component: SteelProduct },
    { path: '/steelmill', component: Steelmill },
    { path: '/steelgrade', component: Steelgrade },

  ]