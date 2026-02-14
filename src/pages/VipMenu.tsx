import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const categories = [
    "Cognac",
    "Whiskey & Tennessee",
    "Tequila",
    "Rum",
    "Champagne",
    "Cocktails",
    "Energy Drinks",
];

const menuData: Record<string, { name: string; price: string }[]> = {


    Cognac: [
        { name: "Hennessy", price: "₦110,000" },
        { name: "Hennessy VSOP", price: "₦180,000" },
        { name: "Martel", price: "₦100,000" },
        { name: "Martel Blue Swift", price: "₦170,000" },
        { name: "Martel XO", price: "₦620,000" },
        { name: "Remy Martin XO", price: "₦540,000" },
    ],

    "Whiskey & Tennessee": [
        { name: "Jameson Black Barrel", price: "₦70,000" },
        { name: "Jameson", price: "₦60,000" },
        { name: "Jack Daniel’s Old MB", price: "₦60,000" },
    
    ],

    Tequila: [
        { name: "Don Julio", price: "₦470,000" },
        { name: "Clase Azul", price: "₦300,000" },
        { name: "Azul Reposado", price: "₦470,000" },
        { name: "Casamigos", price: "₦200,000" },
        { name: "Tequila Silver", price: "₦40,000" },
       
    ],

    Rum: [
        { name: "Bacardi", price: "₦50,000" },
        { name: "Captain Morgan", price: "₦50,000" },
    ],

    Champagne: [
        { name: "Moet & Chandon", price: "₦170,000" },
        { name: "Andre", price: "₦45,000" },
    ],

    Cocktails: [
        { name: "Long Island", price: "₦10,000" },
        { name: "Blue Island", price: "₦10,000" },
        { name: "Gin & Tone", price: "₦10,000" },
        { name: "Virgin Mojito", price: "₦10,000" },
        { name: "Sex on the Beach", price: "₦10,000" },
        { name: "Sangria", price: "₦10,000" },
    ],


    "Soft Drinks": [
        { name: "Water", price: "₦1000" },
        { name: "Coke", price: "₦2000"}
    ],

    Mocktails: [{ name: "Chapman", price: "₦8,000" }],

    "Energy Drinks": [
        { name: "Bullet", price: "₦4000" },
        { name: "Monster", price: "₦3000" },
    ],
};

export default function LoungeMenu() {
    const [openCategory, setOpenCategory] = useState<string | null>(null);

    const toggleCategory = (category: string) => {
        setOpenCategory((prev) => (prev === category ? null : category));
    };

    return (
        <div className="min-h-screen  text-yellow-300 p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold  mb-5 ml-1 text-yellow-400">
              VIP  Price List
            </h1>

            <div className="space-y-4">
                {categories.map((category) => {
                    const isOpen = openCategory === category;

                    return (
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            transition={{ duration: 0.6 }}
                            key={category}
                            className="border border-zinc-700 rounded-xl overflow-hidden bg-gray-100"
                        >
                            {/* Header */}
                            <button
                                onClick={() => toggleCategory(category)}
                                className="w-full flex justify-between items-center p-5 bg-blue-950 hover:bg-zinc-800 transition"
                            >

                                <span className="text-lg font-semibold">{category}</span>
                                <motion.div
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChevronDown />
                                </motion.div>
                            </button>

                            {/* Dropdown Content */}
                            <AnimatePresence>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4 }}
                                        className="bg-zinc-800"
                                    >
                                        <div className="p-4 space-y-3">
                                            {menuData[category]?.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className="flex justify-between border-b border-zinc-700 pb-2"
                                                >
                                                    <span>{item.name}</span>
                                                    <span className="text-yellow-400 font-semibold">
                                                        {item.price}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
