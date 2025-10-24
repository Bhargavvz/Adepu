'use client';

import { useState } from 'react';
import { Comment } from '@/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Reply, Send } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/formatters';

interface CommentSectionProps {
  comments: Comment[];
  onSubmit: (content: string, parentId?: string) => Promise<void>;
}

const CommentSection = ({ comments, onSubmit }: CommentSectionProps) => {
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!newComment.trim()) return;
    
    try {
      setIsLoading(true);
      await onSubmit(newComment);
      setNewComment('');
    } catch (error) {
      console.error('Failed to submit comment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReplySubmit = async (parentId: string) => {
    if (!replyContent.trim()) return;
    
    try {
      setIsLoading(true);
      await onSubmit(replyContent, parentId);
      setReplyContent('');
      setReplyingTo(null);
    } catch (error) {
      console.error('Failed to submit reply:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderComment = (comment: Comment) => {
    return (
      <div key={comment.id} className="flex gap-3">
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src="/images/commenter.jpg" />
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <div className="bg-muted rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">Commenter Name</span>
              <span className="text-xs text-muted-foreground">
                {formatRelativeDate(comment.createdAt)}
              </span>
            </div>
            <p className="mt-1 text-sm">{comment.content}</p>
          </div>
          
          <div className="mt-2 flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs h-6 px-2"
              onClick={() => setReplyingTo(
                replyingTo === comment.id ? null : comment.id
              )}
            >
              <Reply className="h-3 w-3 mr-1" />
              Reply
            </Button>
          </div>
          
          {replyingTo === comment.id && (
            <div className="mt-3 ml-4">
              <Textarea
                placeholder="Write your reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="mb-2"
              />
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => handleReplySubmit(comment.id)}
                  disabled={isLoading || !replyContent.trim()}
                >
                  <Send className="h-3 w-3 mr-1" />
                  Reply
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setReplyingTo(null)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
          
          {/* Render nested comments */}
          <div className="ml-8 mt-4 space-y-4">
            {comments
              .filter(c => c.parentId === comment.id)
              .map(renderComment)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-5 w-5" />
        <h3 className="text-xl font-bold">
          Comments ({comments.length})
        </h3>
      </div>
      
      {/* Add new comment */}
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src="/images/current-user.jpg" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <Textarea
            placeholder="Share your thoughts..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="mb-2"
          />
          <Button 
            onClick={handleSubmit}
            disabled={isLoading || !newComment.trim()}
          >
            <Send className="h-4 w-4 mr-2" />
            Post Comment
          </Button>
        </div>
      </div>
      
      {/* Comments list */}
      <div className="space-y-6">
        {comments
          .filter(comment => !comment.parentId)
          .map(renderComment)}
      </div>
    </div>
  );
};

export default CommentSection;