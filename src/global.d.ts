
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