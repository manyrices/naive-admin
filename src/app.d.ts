interface wmsgoodsReqType {
    page?: number;
    pageIndex?: number;
    pageSize?: number;
    steelMill?: string;
    steelProduct?: number[];
    steelGrade?: number[];
    minThickness?: number;
    minWidth?: number;
    minLength?: number;
    maxThickness?: number;
    maxWidth?: number;
    maxLength?: number;
  }
  
  interface goodsInfo {
    steelMill?: number;
    steelProduct?: number;
    steelGrade?: number;
    profileTips?: string;
    company?: number;
    thickness?: number;
    width?: number;
    length?: string;
    safetyStock?: number;
    id?: number;
    steelMillText?: string;
    steelProductText?: string;
    steelGradeText?: string;
    companyText?: string;
    specs?: string;
    density?: number;
  }