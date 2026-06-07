'use client';

import { cn } from '@/lib/utils/cn';
import { motion } from 'framer-motion';
import type { Message } from '@/lib/stores/builder-store';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('flex gap-3 px-4 py-3', isUser ? 'justify-end' : 'justify-start')}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-bg-elevated border border-border-base flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-xs">{message.agent === 'user' ? '👤' : '🤖'}</span>
        </div>
      )}
      <div
        className={cn(
          'max-w-[80%] rounded-lg px-4 py-2.5 text-sm leading-relaxed',
          isUser
            ? 'bg-[#F7F7F7] text-[#080808] rounded-tr-sm'
            : 'bg-bg-surface border border-border-base text-text-secondary rounded-tl-sm'
        )}
      >
        {message.content}
      </div>
      {isUser && (
        <div className="w-7 h-7 rounded-full bg-bg-elevated border border-border-base flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-xs">👤</span>
        </div>
      )}
    </motion.div>
  );
}