'use client';

import { memo, ReactNode, useMemo } from 'react';

interface MemoizedComponentProps {
  children: ReactNode;
  deps: unknown[];
}

const MemoizedComponent = ({ children, deps }: MemoizedComponentProps) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const memoizedChildren = useMemo(() => children, deps);
  
  return <>{memoizedChildren}</>;
};

export default memo(MemoizedComponent);