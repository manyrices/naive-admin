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

  interface goodsType {
    id?: number;
    code?: string;
    name?: string;
    steel?: boolean;
    processing?: boolean;
    company?: number;
    ordinal?: number;
  }

  interface steelProduct {
    id?: number;
    name?: string;
    code?: string;
    density?: number;
    company?: number;
  }

  interface steelGrade {
    id?: number;
    productId?: number;
    code?: string;
    name?: string;
    uses?: string;
    company?: number;
  }

  interface steelMill {
    id?: number;
    name?: string;
    simpleName?: string;
    code?: string;
    company?: number;
  }
  