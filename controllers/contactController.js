exports.handleContact = (req, res) => {
    const { name, email, message } = req.body;

    // You can add DB saving or Email sending here
    console.log("New contact form submitted:", { name, email, message });

    res.status(200).json({ success: true, msg: "Message received!" });
};
