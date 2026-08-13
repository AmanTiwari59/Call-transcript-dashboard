import React from 'react';
import { highlightTextChunks } from '../../utils/highlightUtils';

interface IAppTextHighlightProps {
  text: string;
  query: string;
  className?: string;
}

export const AppTextHighlight: React.FC<IAppTextHighlightProps> = ({
  text,
  query,
  className = ''
}) => {
  const chunks = highlightTextChunks(text, query);

  return (
    <span className={className}>
      {chunks.map((chunk, index) =>
        chunk.isMatch ? (
          <mark
            key={index}
            className="bg-amber-200/90 text-amber-950 font-semibold px-0.5 rounded-xs shadow-2xs"
          >
            {chunk.text}
          </mark>
        ) : (
          <span key={index}>{chunk.text}</span>
        )
      )}
    </span>
  );
};
