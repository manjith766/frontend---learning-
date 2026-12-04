import React from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PlaygroundIDE from '../../components/editor/PlaygroundIDE';

export default function PlaygroundPage() {
  return (
    <AppLayout fullBleed>
      <PlaygroundIDE />
    </AppLayout>
  );
}
