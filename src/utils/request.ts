import axios, { type AxiosInstance } from "axios";
import { Session } from "./storage";
import { useAppStore } from "@/stores/app";

declare module 'axios' {
  interface AxiosHeaders {
    serv?: string,
    'access-token'?: string,
    'x-access-token'?: string 
  }
  interface AxiosRequestConfig {
    exLink?: boolean
  }
}

// 配置新建一个 axios 实例
const service: AxiosInstance = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	timeout: 50000,
	headers: { 'Content-Type': 'application/json' }
});
service.defaults.headers.common['serv'] = import.meta.env.VITE_NAME

// 防抖
const debounceTokenCancle = new Map()

// 添加请求拦截器
service.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    // 防抖
    const debounceKey = `${config.method}-${config.url}`
    const cancel = debounceTokenCancle.get(debounceKey)
    cancel && cancel()
    const useApp = useAppStore()
    const token = useApp.token || Session.get(useApp.tokenkey)
    if (!config.exLink && token) {
      Object.assign(config.headers, token)
    }
    

    // 防抖
    return new Promise(resolve => {
        const timer = setTimeout(()=> {
          clearTimeout(timer)
          resolve(config)
        }, 500)
        debounceTokenCancle.set(debounceKey, ()=> {
          clearTimeout(timer)
        })
      })
  }, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  });

// 添加响应拦截器
service.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    const { succeeded } = response.data
    const { exLink } = response.config
    if (succeeded !== undefined) {
      if (succeeded === false) {
        // useToast().error(response.data.errors, {
        //   position: 'top'
        // })
        window.$message.error(JSON.stringify(response.data.errors))
        return Promise.reject(response.data);
      } else {
        return exLink? response: response.data
      }
    }
  }, function (error) {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    // useToast().error(error, {
    //   position: 'top'
    // })
    window.$message.error(error.message)
    return Promise.reject(error);
  });

  export default service;