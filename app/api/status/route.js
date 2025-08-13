export async function GET(request) {
  console.log("/api/status endpoint was hit with GET method");
  return new Response(JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
// // pages/api/status.js
// export default function handler(req, res) {
//   console.log("/api/status endpoint was hit");
//   if (req.method === "GET") {
//     res.setHeader("Content-Type", "application/json");
//     res.status(200).json({ status: "ok" });
//   } else {
//     res.status(405).json({ error: "Method Not Allowed" });
//   }
// }
