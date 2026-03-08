import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DeviceSlot, { type DeviceData } from '../components/DeviceSlot';
import './ComparePage.css';

// Mock Data
const MOCK_DEVICES: DeviceData[] = [
  {
    id: 'dev-1',
    name: 'Proxima 15 Pro',
    brand: 'Aether',
    image: '', // Placeholder
    specs: {
      display: '6.7" OLED, 120Hz ProMotion',
      chipset: 'A17 Pro Bionic',
      ram: '8GB Unified Memory',
      battery: '4422 mAh, All-day life'
    }
  },
  {
    id: 'dev-2',
    name: 'Galaxy S24 Ultra',
    brand: 'Nova',
    image: '',
    specs: {
      display: '6.8" Dynamic AMOLED 2X',
      chipset: 'Snapdragon 8 Gen 3',
      ram: '12GB LPDDR5X',
      battery: '5000 mAh, 45W Fast Charge'
    }
  },
  {
    id: 'dev-3',
    name: 'Pixel 8 Pro',
    brand: 'Nexus',
    image: '',
    specs: {
      display: '6.7" LTPO OLED, 1-120Hz',
      chipset: 'Tensor G3',
      ram: '12GB LPDDR5X',
      battery: '5050 mAh, 30W Fast Charge'
    }
  },
  {
    id: 'dev-4',
    name: 'Xperia 1 V',
    brand: 'Sonix',
    image: '',
    specs: {
      display: '6.5" 4K HDR OLED, 120Hz',
      chipset: 'Snapdragon 8 Gen 2',
      ram: '12GB LPDDR5X',
      battery: '5000 mAh, 30W Fast Charge'
    }
  },
  {
    id: 'dev-5',
    name: 'ZenFone 10',
    brand: 'Asis',
    image: '',
    specs: {
      display: '5.9" AMOLED, 144Hz',
      chipset: 'Snapdragon 8 Gen 2',
      ram: '8GB LPDDR5X',
      battery: '4300 mAh, 30W Fast Charge'
    }
  }
];

const MAX_DEVICES = 5;

const ComparePage = () => {
  // Start with 2 initial devices
  const [selectedDevices, setSelectedDevices] = useState<DeviceData[]>([MOCK_DEVICES[0], MOCK_DEVICES[1]]);
  
  const handleRemoveDevice = (indexToRemove: number) => {
    setSelectedDevices(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleAddDevice = () => {
    if (selectedDevices.length >= MAX_DEVICES) return;
    
    // Pick the next available device from mock data that isn't already selected
    const availableDevices = MOCK_DEVICES.filter(
      mock => !selectedDevices.some(selected => selected.id === mock.id)
    );
    
    if (availableDevices.length > 0) {
      setSelectedDevices(prev => [...prev, availableDevices[0]]);
    }
  };

  // Determine how many slots to show
  // If we have selected < MAX_DEVICES, we show the selected ones + 1 empty slot
  // If we have selected MAX_DEVICES, we show only the selected ones
  const totalSlots = Math.min(selectedDevices.length + 1, MAX_DEVICES);
  
  // Calculate grid template columns depending on slots
  const gridTemplateColumns = useMemo(() => {
    if (totalSlots === 1) return 'minmax(280px, 400px)';
    if (totalSlots === 2) return 'repeat(2, minmax(280px, 1fr))';
    if (totalSlots === 3) return 'repeat(3, minmax(280px, 1fr))';
    return 'repeat(auto-fit, minmax(280px, 1fr))';
  }, [totalSlots]);

  return (
    <div className="compare-page">
      <div className="compare-header">
        <h1>Device Comparison</h1>
        <p>Analyze specifications side by side</p>
      </div>

      <div className="comparison-grid" style={{ gridTemplateColumns }}>
        <AnimatePresence mode="popLayout">
          {selectedDevices.map((device, index) => (
            <DeviceSlot
              key={device.id}
              device={device}
              onRemove={() => handleRemoveDevice(index)}
            />
          ))}
          
          {selectedDevices.length < MAX_DEVICES && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key="add-slot"
            >
              <DeviceSlot onAddPlaceholder={handleAddDevice} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {selectedDevices.length === MAX_DEVICES && (
        <div className="limit-reached-msg">
          Maximum of {MAX_DEVICES} devices reached for comparison.
        </div>
      )}
    </div>
  );
};

export default ComparePage;
