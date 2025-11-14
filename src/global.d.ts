
interface Window {
    $message: {
        success: (content: string) => void;
        error: (content: string) => void;
        info: (content: string) => void;
        warning: (content: string) => void;
    };
    $dialog: {
        success: DialogApiInjection;
        error: DialogApiInjection;
        warning: DialogApiInjection;
    };
}

interface paginationType {
    page?: number;
    pageIndex?: number;
    pageSize?: number;
    pageSizes?: number[];
    onChange? : Function;
    onUpdatePageSize? : Function;
    itemCount? : 0;
}