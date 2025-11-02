import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { useState } from "react";
import { ArrowLeft, Copy, Check, Settings, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { LiveStream } from "@shared/schema";

export default function StreamDetailPage() {
  const [, params] = useRoute("/stream/:id");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const { data: stream, isLoading } = useQuery<LiveStream>({
    queryKey: [`/api/streams/${params?.id}`],
    enabled: !!params?.id,
  });

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-300">Loading...</p>
      </div>
    );
  }

  if (!stream) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">Stream not found</p>
            <Link href="/">
              <Button data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button data-testid="button-back" variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Video className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle data-testid="text-stream-name" className="text-3xl">{stream.name}</CardTitle>
                  <CardDescription data-testid="text-stream-id">Stream ID: {stream.id}</CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Broadcast Settings
              </CardTitle>
              <CardDescription>
                Use these credentials with OBS Studio, Streamlabs, or any RTMP-compatible streaming software
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  RTMP Server URL
                </label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded border" data-testid="text-rtmp-url">
                    {stream.rtmpUrl}
                  </code>
                  <Button
                    data-testid="button-copy-rtmp"
                    size="icon"
                    variant="outline"
                    onClick={() => copyToClipboard(stream.rtmpUrl!, "rtmp")}
                  >
                    {copiedField === "rtmp" ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Stream Key
                </label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded border" data-testid="text-stream-key">
                    {stream.streamKey}
                  </code>
                  <Button
                    data-testid="button-copy-key"
                    size="icon"
                    variant="outline"
                    onClick={() => copyToClipboard(stream.streamKey!, "key")}
                  >
                    {copiedField === "key" ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Keep this key private. Anyone with this key can stream to your channel.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  HLS Playback URL
                </label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-gray-100 dark:bg-gray-800 p-3 rounded border break-all" data-testid="text-hls-url">
                    {stream.hlsUrl}
                  </code>
                  <Button
                    data-testid="button-copy-hls"
                    size="icon"
                    variant="outline"
                    onClick={() => copyToClipboard(stream.hlsUrl!, "hls")}
                  >
                    {copiedField === "hls" ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Stream</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <li>Download and install streaming software (OBS Studio recommended)</li>
                <li>In OBS, go to Settings → Stream</li>
                <li>Set Service to "Custom"</li>
                <li>Copy the RTMP Server URL above and paste it as Server</li>
                <li>Copy the Stream Key above and paste it as Stream Key</li>
                <li>Click "Start Streaming" in OBS</li>
                <li>Your stream will be live on the watch page within a few seconds</li>
              </ol>
              <div className="mt-6">
                <Link href={`/watch/${stream.id}`}>
                  <Button data-testid="button-watch-stream" className="w-full">
                    <Video className="w-4 h-4 mr-2" />
                    Watch Stream
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
