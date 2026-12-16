import FormData from "form-data";
import userModel from "../models/user.model.js";
import axios from "axios";

export const generateImage = async (req, res) => {
    try {
        const { userId, prompt } = req.body;

        const user = await userModel.findById(userId);

        if (!user || !prompt) {
            return res.json({ success: false, message: "Missing Details" });
        }

        if (user.creditBalance <= 0) {
            return res.json({
                success: false,
                message: "Insufficient Credit Balance",
                creditBalance: user.creditBalance,
            });
        }

        const apiKey = (process.env.CLIPDROP_API || "").trim();
        if (!apiKey) {
            return res.json({
                success: false,
                message: "CLIPDROP_API key is not configured",
            });
        }

        const formData = new FormData();
        formData.append("prompt", prompt);

        const { data } = await axios.post(
            "https://clipdrop-api.co/text-to-image/v1",
            formData,
            {
                headers: {
                    "x-api-key": apiKey,
                    ...formData.getHeaders(),
                },
                responseType: "arraybuffer",
            }
        );

        const base64Image = Buffer.from(data, "binary").toString("base64");
        const resultImage = `data:image/png;base64,${base64Image}`;

        await userModel.findByIdAndUpdate(user._id, {
            creditBalance: user.creditBalance - 1,
        });

        return res.json({
            success: true,
            message: "Image Generated",
            creditBalance: user.creditBalance - 1,
            resultImage,
        });
    } catch (error) {
        let errorMessage = error.message;
        if (error.response?.data) {
            try {
                const raw = Buffer.isBuffer(error.response.data)
                    ? error.response.data.toString("utf8")
                    : String(error.response.data);
                const parsed = JSON.parse(raw);
                errorMessage = parsed.error || parsed.message || raw;
            } catch {
                errorMessage = Buffer.isBuffer(error.response.data)
                    ? error.response.data.toString("utf8")
                    : error.message;
            }
        }
        console.log("ClipDrop/Image Error:", error.response?.status, errorMessage);
        res.json({ success: false, message: errorMessage });
    }
};
