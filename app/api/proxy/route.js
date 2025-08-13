export async function POST(req) {
  try {
    const baseUrl = process.env.API_URL;
    const requestContentType = req.headers.get("content-type") || "";
    
    let targetUrl, sessionId, requestBody, headers;

    // Handle FormData (file uploads)
    if (requestContentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      targetUrl = baseUrl + '/' + formData.get("url");
      sessionId = formData.get("sid");
      
      // Create new FormData for the upstream request
      requestBody = new FormData();
      for (const [key, value] of formData.entries()) {
        if (key !== "url" && key !== "sid") {
          requestBody.append(key, value);
        }
      }
      
      headers = {};
      if (sessionId) {
        headers["Cookie"] = `sid=${sessionId}`;
      }
      // Don't set Content-Type for FormData, let the browser set it
    } else {
      // Handle JSON requests
      const body = await req.json();
      targetUrl = baseUrl + body.url;
      sessionId = body.sid;
      requestBody = JSON.stringify(body);
      
      headers = { "Content-Type": "application/json" };
      if (sessionId) {
        headers["Cookie"] = `sid=${sessionId}`;
      }
    }

    if (!targetUrl) {
      return new Response(
        JSON.stringify({ error: "Missing target URL in request body" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const response = await fetch(targetUrl, {
      method: "POST",
      headers,
      body: requestBody,
    });

    // If the upstream returned a binary file, stream it straight back:
    const contentType = response.headers.get("content-type") || "";
    const isBinary = 
      contentType.includes("application/octet-stream") ||
      contentType.includes("application/vnd.ms-excel") ||
      contentType.includes("application/vnd.openxmlformats-officedocument") ||
      contentType.includes("application/pdf") ||
      contentType.includes("application/zip");

    if (isBinary) {
      // proxy binary body & headers (incl. Content-Disposition)
      const proxyHeaders = new Headers();
      proxyHeaders.set("Content-Type", contentType);
      const cd = response.headers.get("content-disposition");
      if (cd) proxyHeaders.set("Content-Disposition", cd);

      return new Response(response.body, {
        status: response.status,
        headers: proxyHeaders,
      });
    }

    // otherwise treat as text/JSON exactly as before
    const text = await response.text();
    return new Response(text, {
      status: response.status,
      headers: { "Content-Type": contentType },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Proxy POST error", message: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function GET(req) {
  try {
    const baseUrl = process.env.API_URL;
    const { searchParams } = new URL(req.url);
    const targetUrl = baseUrl + searchParams.get("url");
    const sessionId = searchParams.get("sid");

    if (!targetUrl) {
      return new Response(
        JSON.stringify({ error: "Missing target URL in query string" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const headers = {};
    if (sessionId) {
      headers["Cookie"] = `sid=${sessionId}`;
    }

    const response = await fetch(targetUrl, { method: "GET", headers });

    const contentType = response.headers.get("content-type") || "";
    const isBinary =
      contentType.includes("application/octet-stream") ||
      contentType.includes("application/vnd.ms-excel") ||
      contentType.includes("application/vnd.openxmlformats-officedocument") ||
      contentType.includes("application/pdf") ||
      contentType.includes("application/zip");

    if (isBinary) {
      const proxyHeaders = new Headers();
      proxyHeaders.set("Content-Type", contentType);
      const cd = response.headers.get("content-disposition");
      if (cd) proxyHeaders.set("Content-Disposition", cd);

      console.log("Binary 1")

      return new Response(response.body, {
        status: response.status,
        headers: proxyHeaders,
      });
    }

      console.log("Binary 2")


    const text = await response.text();
    return new Response(text, {
      status: response.status,
      headers: { "Content-Type": contentType },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Proxy GET error", message: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
