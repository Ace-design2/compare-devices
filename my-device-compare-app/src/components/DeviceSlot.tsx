import { motion } from 'framer-motion';
import { Cpu, Maximize, Battery, HardDrive, X } from 'lucide-react';
import './DeviceSlot.css';

export interface DeviceData {
  id: string;
  name: string;
  brand: string;
  image: string;
  specs: {
    display: string;
    chipset: string;
    ram: string;
    battery: string;
  };
}

interface DeviceSlotProps {
  device?: DeviceData;
  onRemove?: () => void;
  onAddPlaceholder?: () => void;
}

const DeviceSlot = ({ device, onRemove, onAddPlaceholder }: DeviceSlotProps) => {
  if (!device) {
    return (
      <motion.div 
        className="device-slot empty"
        onClick={onAddPlaceholder}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="empty-content">
          <div className="add-icon-wrapper">
            <span className="add-icon">+</span>
          </div>
          <p>Add Device</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="device-slot filled"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="slot-header">
        <div className="device-brand">{device.brand}</div>
        {onRemove && (
          <button className="remove-btn" onClick={onRemove} aria-label="Remove device">
            <X size={16} />
          </button>
        )}
      </div>
      
      <div className="device-image-container">
        {/* Using a placeholder div with subtle gray background as styling requirement 
            if no real image is provided. We will just use background color and text for now */}
        <div className="image-placeholder">
          {/* We'll simulate device images for the minimalist feel */}
          <div className="mock-device-screen"></div>
        </div>
      </div>
      
      <h3 className="device-name">{device.name}</h3>
      
      <div className="specs-list">
        <div className="spec-item">
          <Maximize size={18} className="spec-icon" />
          <span className="spec-value">{device.specs.display}</span>
        </div>
        <div className="spec-item">
          <Cpu size={18} className="spec-icon" />
          <span className="spec-value">{device.specs.chipset}</span>
        </div>
        <div className="spec-item">
          <HardDrive size={18} className="spec-icon" />
          <span className="spec-value">{device.specs.ram}</span>
        </div>
        <div className="spec-item">
          <Battery size={18} className="spec-icon" />
          <span className="spec-value">{device.specs.battery}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DeviceSlot;
