const { ONE_SIGNAL_CONFIG } = require("../config/app.config");
const https = require("https");

// Send push notification to OneSignal
function SendNotification(data, callback) {
    const headers = {
        "Content-Type": "application/json; charset=utf-8",
        Authorization: "Basic " + ONE_SIGNAL_CONFIG.API_KEY,
    };

    const options = {
        host: "onesignal.com",
        port: 443,
        path: "/api/v1/notifications",
        method: "POST",
        headers,
    };

    const req = https.request(options, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
            const parsed = JSON.parse(body || "{}");
            return callback(null, parsed);
        });
    });

    req.on("error", (e) => {
        return callback({ message: e.message || e });
    });

    req.write(JSON.stringify(data));
    req.end();
}

module.exports = {
    SendNotification,
};
