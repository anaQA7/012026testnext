"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ContactHostProps {
  hostName: string;
}

export function ContactHost({ hostName }: ContactHostProps) {
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    // Handle message sending
    console.log("Message sent:", message);
    setMessage("");
    setShowModal(false);
  };

  return (
    <>
      <Button
        variant={"destructive"}
        onClick={() => setShowModal(true)}
        className="w-full border-charcoal text-charcoal hover:bg-beige mt-4"
      >
        <MessageCircle className="w-4 h-4 mr-2" />
        Contact Host
      </Button>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-cream rounded-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl font-bold text-charcoal">
                Message {hostName}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-beige rounded-full transition-colors duration-200"
              >
                <X className="w-6 h-6 text-charcoal" />
              </button>
            </div>

            <div className="space-y-4">
              <Textarea
                placeholder="Hi! I'd love to learn more about your property..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="resize-none"
              />

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSend}
                  disabled={!message.trim()}
                  className="flex-1 bg-coral hover:bg-coral/90 text-white"
                >
                  Send Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
