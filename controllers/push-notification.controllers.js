const { ONE_SIGNAL_CONFIG } = require ("../config/app.config");
// service lives in services/, not service/
const pushNotificationService = require("../services/push-notification.services");

// GET /SendNotification?device=ID1,ID2 sends a test notification
exports.SendNotification = (req, res, next) => {
    const deviceParam = req.query.device;
    const deviceIds = typeof deviceParam === "string"
        ? deviceParam.split(",").map((s) => s.trim()).filter(Boolean)
        : [];

    if (!deviceIds.length) {
        return res.status(400).send({
            message: "device query param required, e.g. /SendNotification?device=PLAYER_ID",
        });
    }

    const message = {
        app_id: ONE_SIGNAL_CONFIG.APP_ID,
        contents: { en: "Test Push Notification" },
        include_player_ids: deviceIds,
        data: { PushTitle: "CUSTOM NOTIFICATION" },
    };

    pushNotificationService.SendNotification(message, (error, result) => {
        if (error) return next(error);
        return res.status(200).send({ message: "Success", data: result });
    });
};

exports.SendNotificationToDevice = (req, res, next) => {
    const deviceIds = Array.isArray(req.body.device) ? req.body.device : [req.body.device].filter(Boolean);

    var message = {
        app_id: ONE_SIGNAL_CONFIG.APP_ID,
        contents: {"en": "Test Push Notification"},
        include_player_ids: deviceIds,
        content_available: true,
        small_icon: "ic_notification_icon",
        data: {
            PushTitle: "CUSTOM NOTIFICATION"
        },
    };


    pushNotificationService.SendNotification(message, (error, result) => {
        if(error) {
            return next(error);
        }

        return res.status(200).send({
            message: "Success",
            data: result
        })
    })
}
