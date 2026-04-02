"use client";

import { useState } from "react";
import { Star, MessageSquarePlus, ShieldCheck, ThumbsUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

interface Review {
  id: string;
  authorName: string;
  authorImage?: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
  helpfulCount: number;
}

export default function ReviewsSection({ 
  targetType, 
  targetId, 
  initialReviews = [] 
}: { 
  targetType: "PROPERTY" | "USER" | "LOCATION", 
  targetId: string,
  initialReviews?: Review[]
}) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews.length ? initialReviews : [
    {
      id: "r1",
      authorName: "Karthik R.",
      rating: 5,
      comment: "Excellent soil quality as advertised. The legal audit provided by TrueAcre saved us weeks of verification time.",
      date: "2 weeks ago",
      isVerified: true,
      helpfulCount: 12
    },
    {
      id: "r2",
      authorName: "Priya V.",
      rating: 4,
      comment: "Good location, but the borewell depth was slightly lower than expected. Still a solid investment.",
      date: "1 month ago",
      isVerified: false,
      helpfulCount: 4
    }
  ]);

  const [isWriting, setIsWriting] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");

  const avgRating = reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "0.0";

  const handleSubmit = () => {
    if (!newComment.trim()) return;
    const newReview = {
      id: Date.now().toString(),
      authorName: "Current User",
      rating: newRating,
      comment: newComment,
      date: "Just now",
      isVerified: false, // Must be verified by admin for transaction completion
      helpfulCount: 0
    };
    setReviews([newReview, ...reviews]);
    setIsWriting(false);
    setNewComment("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Reviews & Ratings 
            <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-amber-200">
              <Star className="h-3 w-3 fill-amber-500 text-amber-500 mr-1" /> {avgRating} ({reviews.length})
            </Badge>
          </h2>
          <p className="text-sm text-slate-500 mt-1">Real feedback from verified buyers and agents.</p>
        </div>
        <Button onClick={() => setIsWriting(!isWriting)} variant="outline" className="gap-2">
          <MessageSquarePlus className="h-4 w-4" /> Write a Review
        </Button>
      </div>

      {isWriting && (
        <Card className="border-primary/20 bg-primary/5 shadow-inner">
          <CardContent className="pt-6">
            <h3 className="text-sm font-semibold mb-3">Rate your experience</h3>
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  className={`h-6 w-6 cursor-pointer transition-colors ${newRating >= star ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
                  onClick={() => setNewRating(star)}
                />
              ))}
            </div>
            <Textarea 
              placeholder="Share details of your experience with this property or seller..." 
              className="resize-none mb-3 bg-white"
              rows={3}
              value={newComment}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewComment(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setIsWriting(false)}>Cancel</Button>
              <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90">Post Review</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4 pt-2">
        {reviews.map((r) => (
          <div key={r.id} className="bg-white border rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border">
                  {r.authorImage ? <AvatarImage src={r.authorImage} /> : <AvatarFallback className="bg-slate-100 text-slate-600 font-semibold">{r.authorName.charAt(0)}</AvatarFallback>}
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-sm text-slate-900">{r.authorName}</h4>
                    {r.isVerified && <Badge variant="secondary" className="bg-green-50 text-green-700 hover:bg-green-50 py-0 text-[10px] h-5 border-green-200"><ShieldCheck className="h-3 w-3 mr-0.5" /> Verified Purchase</Badge>}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={`h-3 w-3 ${r.rating >= star ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{r.comment}</p>
            <div className="mt-4 pt-4 border-t flex items-center gap-4">
              <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors">
                <ThumbsUp className="h-3.5 w-3.5" /> Helpful ({r.helpfulCount})
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
