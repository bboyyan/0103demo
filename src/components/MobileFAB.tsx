import React, { useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Calendar } from 'lucide-react';

export const MobileFAB = () => {
    const { scrollY } = useScroll();
    const [visible, setVisible] = useState(true);

    // Example: Hide when at very top if desired, or always show.
    // Let's keep it always visible for conversion optimization unless requested otherwise.
    // Or maybe add a small entrance animation.

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 1 }}
            className="md:hidden fixed bottom-6 left-6 right-6 z-50"
        >
            <button className="w-full bg-rose-500 text-white py-4 rounded-full shadow-xl font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2 hover:bg-rose-600 active:scale-95 transition-all">
                <Calendar size={18} />
                Book Appointment
            </button>
        </motion.div>
    );
};
