interface CloudinaryStreamResponse {
  id: string;
  input: {
    uri: string;
    stream_key: string;
  };
  outputs: Array<{
    type: string;
    uri: string;
  }>;
}

export async function createCloudinaryStream(name: string): Promise<CloudinaryStreamResponse> {
  const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary credentials are not configured");
  }

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

  const response = await fetch(
    `https://api.cloudinary.com/v2/video/${cloudName}/live_streams`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        input: {
          type: 'rtmp',
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to create Cloudinary stream: ${error}`);
  }

  const result = await response.json();
  return result.data;
}

export async function deleteCloudinaryStream(streamId: string): Promise<void> {
  const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary credentials are not configured");
  }

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

  const response = await fetch(
    `https://api.cloudinary.com/v2/video/${cloudName}/live_streams/${streamId}`,
    {
      method: 'DELETE',
      headers: {
        'Authorization': `Basic ${auth}`,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to delete Cloudinary stream: ${error}`);
  }
}

export async function getCloudinaryStreamStatus(streamId: string): Promise<any> {
  const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary credentials are not configured");
  }

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

  const response = await fetch(
    `https://api.cloudinary.com/v2/video/${cloudName}/live_streams/${streamId}`,
    {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${auth}`,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get Cloudinary stream status: ${error}`);
  }

  const result = await response.json();
  return result.data;
}
