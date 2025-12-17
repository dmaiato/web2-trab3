import QRCode from "qrcode";
export class GeneratePollQRCodeUseCase {
    constructor(pollRepository) {
        this.pollRepository = pollRepository;
    }
    async execute(input) {
        const poll = await this.pollRepository.findById(input.pollId);
        if (!poll) {
            throw new Error("Poll not found");
        }
        const baseUrl = input.baseUrl || "http://localhost:3333";
        const pollUrl = `${baseUrl}/polls/${input.pollId}`;
        try {
            const qrCodeDataURL = await QRCode.toDataURL(pollUrl, {
                errorCorrectionLevel: "M",
                type: "image/png",
                margin: 1,
                width: 300,
            });
            return qrCodeDataURL;
        }
        catch (error) {
            throw new Error("Failed to generate QR Code");
        }
    }
}
