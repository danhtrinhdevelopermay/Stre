import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useRoute, Link } from "wouter";
import Hls from "hls.js";
import { ArrowLeft, Radio, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LiveStream } from "@shared/schema";

export default function WatchPage() {
  const [, params] = useRoute("/watch/:id");
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isLive, setIsLive] = useState(false);

  const { data: stream, isLoading } = useQuery<LiveStream>({
    queryKey: [`/api/streams/${params?.id}`],
    enabled: !!params?.id,
    refetchInterval: 5000,
  });

  const { data: statusData } = useQuery({
    queryKey: [`/api/streams/${params?.id}/status`],
    enabled: !!params?.id,
    refetchInterval: 5000,
  });

  useEffect(() => {
    if (statusData) {
      setIsLive(statusData.status === "active");
    }
  }, [statusData]);

  useEffect(() => {
    if (!stream?.hlsUrl || !videoRef.current) return;

    const video = videoRef.current;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(stream.hlsUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              break;
          }
        }
      });

      hlsRef.current = hls;

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = stream.hlsUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch(() => {});
      });
    }
  }, [stream?.hlsUrl]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 animate-spin mx-auto text-primary mb-4" />
          <p className="text-gray-600 dark:text-gray-300">Loading stream...</p>
        </div>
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

        <div className="max-w-6xl mx-auto">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle data-testid="text-stream-title" className="text-2xl">{stream.name}</CardTitle>
                <div className="flex items-center gap-2">
                  {isLive && (
                    <span className="flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold" data-testid="badge-live">
                      <Radio className="w-4 h-4 animate-pulse" />
                      LIVE
                    </span>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  data-testid="video-player"
                  className="w-full h-full"
                  controls
                  autoPlay
                  muted
                  playsInline
                />
                {!isLive && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <div className="text-center text-white">
                      <Radio className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-xl font-semibold" data-testid="text-stream-offline">Stream is offline</p>
                      <p className="text-sm text-gray-300 mt-2">
                        Waiting for broadcast to start...
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Stream Status</h3>
                  <p data-testid="text-status" className={`text-sm ${isLive ? "text-green-600 dark:text-green-400" : "text-gray-600 dark:text-gray-400"}`}>
                    {isLive ? "Broadcasting" : "Offline"}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Created</h3>
                  <p data-testid="text-created" className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(stream.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
