import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { Video, Plus, Trash2, ExternalLink, Play, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { LiveStream } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function HomePage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [streamName, setStreamName] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: streams = [], isLoading } = useQuery<LiveStream[]>({
    queryKey: ["/api/streams"],
  });

  const createMutation = useMutation({
    mutationFn: async (name: string) => {
      return apiRequest("/api/streams", {
        method: "POST",
        body: JSON.stringify({ name }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/streams"] });
      setIsCreateOpen(false);
      setStreamName("");
      toast({
        title: "Stream created",
        description: "Your live stream has been created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest(`/api/streams/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/streams"] });
      toast({
        title: "Stream deleted",
        description: "The stream has been deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCreate = () => {
    if (streamName.trim()) {
      createMutation.mutate(streamName);
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Video className="w-10 h-10 text-primary" />
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Live Stream Platform</h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">Powered by Cloudinary</p>
            </div>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-stream" size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Create Stream
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Live Stream</DialogTitle>
                <DialogDescription>
                  Enter a name for your live stream. You'll receive RTMP credentials to start broadcasting.
                </DialogDescription>
              </DialogHeader>
              <Input
                data-testid="input-stream-name"
                placeholder="Stream name"
                value={streamName}
                onChange={(e) => setStreamName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              />
              <DialogFooter>
                <Button
                  data-testid="button-submit-create"
                  onClick={handleCreate}
                  disabled={createMutation.isPending || !streamName.trim()}
                >
                  {createMutation.isPending ? "Creating..." : "Create Stream"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mt-2" />
                </CardHeader>
                <CardContent>
                  <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : streams.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent>
              <Video className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No streams yet
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Create your first live stream to get started
              </p>
              <Button data-testid="button-create-first" onClick={() => setIsCreateOpen(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Stream
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {streams.map((stream) => (
              <Card key={stream.id} data-testid={`card-stream-${stream.id}`} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="truncate" data-testid={`text-stream-name-${stream.id}`}>{stream.name}</span>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        stream.status === "active"
                          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                      }`}
                      data-testid={`status-${stream.id}`}
                    >
                      {stream.status === "active" ? "Live" : "Inactive"}
                    </span>
                  </CardTitle>
                  <CardDescription data-testid={`text-created-${stream.id}`}>
                    Created {new Date(stream.createdAt).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {stream.rtmpUrl && (
                    <div className="text-sm">
                      <div className="font-medium text-gray-700 dark:text-gray-300 mb-1">RTMP URL</div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded truncate" data-testid={`text-rtmp-${stream.id}`}>
                          {stream.rtmpUrl}
                        </code>
                        <Button
                          data-testid={`button-copy-rtmp-${stream.id}`}
                          size="icon"
                          variant="ghost"
                          onClick={() => copyToClipboard(stream.rtmpUrl!, `rtmp-${stream.id}`)}
                        >
                          {copiedId === `rtmp-${stream.id}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                  {stream.streamKey && (
                    <div className="text-sm">
                      <div className="font-medium text-gray-700 dark:text-gray-300 mb-1">Stream Key</div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded truncate" data-testid={`text-key-${stream.id}`}>
                          {stream.streamKey}
                        </code>
                        <Button
                          data-testid={`button-copy-key-${stream.id}`}
                          size="icon"
                          variant="ghost"
                          onClick={() => copyToClipboard(stream.streamKey!, `key-${stream.id}`)}
                        >
                          {copiedId === `key-${stream.id}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Link href={`/watch/${stream.id}`}>
                    <Button data-testid={`button-watch-${stream.id}`} className="flex-1" variant="default">
                      <Play className="w-4 h-4 mr-2" />
                      Watch
                    </Button>
                  </Link>
                  <Link href={`/stream/${stream.id}`}>
                    <Button data-testid={`button-details-${stream.id}`} variant="outline">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button
                    data-testid={`button-delete-${stream.id}`}
                    variant="destructive"
                    size="icon"
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this stream?")) {
                        deleteMutation.mutate(stream.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
