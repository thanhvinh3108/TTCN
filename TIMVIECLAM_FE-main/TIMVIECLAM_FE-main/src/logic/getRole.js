export function getRoleFromAccessToken(accessToken) {
    if (!accessToken) return null;

    try {
        // Tách payload (phần giữa dấu '.')
        const payloadBase64 = accessToken.split('.')[1];

        // Thêm padding nếu cần (Base64 URL safe)
        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
        const payloadJson = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
                .join('')
        );

        // Parse JSON payload
        const payload = JSON.parse(payloadJson);

        // Trả về role (hoặc null nếu không có)
        return payload.role || null;
    } catch (err) {
        console.error('AccessToken không hợp lệ', err);
        return null;
    }
}