interface UserAgentDetails {
    os: string;
    browser: string;
}

const parseUserAgent = (userAgentString: string = ""): UserAgentDetails => {
    let os = "Unknown OS";
    let browser = "Unknown Browser";

    if (/windows/i.test(userAgentString)) {
        os = "Windows";
    } else if (/macintosh|mac os x/i.test(userAgentString)) {
        os = "macOS";
    } else if (/linux/i.test(userAgentString)) {
        os = "Linux";
    } else if (/android/i.test(userAgentString)) {
        os = "Android";
    } else if (/iphone|ipad|ipod/i.test(userAgentString)) {
        os = "iOS";
    }

    if (/chrome|crios/i.test(userAgentString)) {
        browser = "Chrome";
    } else if (/firefox|iceweasel/i.test(userAgentString)) {
        browser = "Firefox";
    } else if (/safari/i.test(userAgentString) && !/chrome/i.test(userAgentString)) {
        browser = "Safari";
    } else if (/msie|trident/i.test(userAgentString)) {
        browser = "Internet Explorer";
    } else if (/edge/i.test(userAgentString)) {
        browser = "Edge";
    }

    return { os, browser };
};

export = parseUserAgent;
