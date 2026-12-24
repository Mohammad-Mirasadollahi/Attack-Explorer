import React, { Suspense } from 'react';

/** Stand-in for next/dynamic: the inspection page runs outside Next. */
export default function dynamic(load: () => Promise<unknown>, opts?: { loading?: React.ComponentType }) {
  const Lazy = React.lazy(async () => {
    const m = (await load()) as { default?: React.ComponentType } | React.ComponentType;
    return { default: (typeof m === 'function' ? m : (m.default ?? m)) as React.ComponentType };
  });
  const Loading = opts?.loading;
  return function Dynamic(props: object) {
    return (
      <Suspense fallback={Loading ? <Loading /> : null}>
        <Lazy {...props} />
      </Suspense>
    );
  };
}
