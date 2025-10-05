import { useState } from 'react';
import ExampleModal from '../ExampleModal';
import { Button } from '@/components/ui/button';

export default function ExampleModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>
        Ouvrir l'exemple
      </Button>
      <ExampleModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
