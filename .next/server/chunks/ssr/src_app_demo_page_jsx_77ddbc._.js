module.exports = {

"[project]/src/app/demo/page.jsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const DemoPage = ()=>{
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('restaurants');
    const [selectedRestaurant, setSelectedRestaurant] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedDate, setSelectedDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [selectedTime, setSelectedTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [guests, setGuests] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(2);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showSuccessModal, setShowSuccessModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Premium restaurant data with 4K images
    const restaurants = [
        {
            id: 1,
            name: "Michelin Star Dining",
            cuisine: "French Contemporary",
            rating: 4.9,
            price: "$$$$",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            chef: "Chef Antoine Dubois",
            location: "Downtown Manhattan",
            reviews: 2847,
            available: true,
            specialty: "Award-winning tasting menu",
            ambiance: "Elegant & Romantic",
            dress_code: "Smart Casual",
            gallery: [
                "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            ]
        },
        {
            id: 2,
            name: "Sakura Premium Sushi",
            cuisine: "Japanese Omakase",
            rating: 4.8,
            price: "$$$",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2127&q=80",
            chef: "Master Tanaka Hiroshi",
            location: "Tribeca",
            reviews: 1923,
            available: true,
            specialty: "Fresh sashimi & premium wagyu",
            ambiance: "Zen & Minimalist",
            dress_code: "Business Casual",
            gallery: [
                "https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            ]
        },
        {
            id: 3,
            name: "Rooftop Garden Bistro",
            cuisine: "Modern American",
            rating: 4.7,
            price: "$$$",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            chef: "Chef Emma Rodriguez",
            location: "Brooklyn Heights",
            reviews: 1456,
            available: true,
            specialty: "Farm-to-table & craft cocktails",
            ambiance: "Trendy & Vibrant",
            dress_code: "Casual",
            gallery: [
                "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
                "https://images.unsplash.com/photo-1559329007-40df8de8c4dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            ]
        },
        {
            id: 4,
            name: "Mediterranean Terrace",
            cuisine: "Mediterranean Fusion",
            rating: 4.6,
            price: "$$",
            image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2131&q=80",
            chef: "Chef Marco Santini",
            location: "Little Italy",
            reviews: 987,
            available: false,
            specialty: "Wood-fired pizzas & fresh seafood",
            ambiance: "Warm & Cozy",
            dress_code: "Casual",
            gallery: [
                "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
            ]
        },
        {
            id: 5,
            name: "The Steakhouse Elite",
            cuisine: "Premium Steakhouse",
            rating: 4.9,
            price: "$$$$",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
            chef: "Chef Robert Sterling",
            location: "Midtown",
            reviews: 3421,
            available: true,
            specialty: "Dry-aged steaks & wine pairing",
            ambiance: "Classic & Sophisticated",
            dress_code: "Formal",
            gallery: [
                "https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            ]
        },
        {
            id: 6,
            name: "Coastal Seafood House",
            cuisine: "Fresh Seafood",
            rating: 4.5,
            price: "$$$",
            image: "https://images.unsplash.com/photo-1587899897387-091ebd01a6b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80",
            chef: "Chef Marina Wells",
            location: "Harbor District",
            reviews: 1567,
            available: true,
            specialty: "Daily catch & lobster specialties",
            ambiance: "Nautical & Fresh",
            dress_code: "Smart Casual",
            gallery: [
                "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
            ]
        }
    ];
    const timeSlots = [
        "11:30 AM",
        "12:00 PM",
        "12:30 PM",
        "1:00 PM",
        "1:30 PM",
        "2:00 PM",
        "2:30 PM",
        "5:30 PM",
        "6:00 PM",
        "6:30 PM",
        "7:00 PM",
        "7:30 PM",
        "8:00 PM",
        "8:30 PM",
        "9:00 PM",
        "9:30 PM"
    ];
    const featuredOffers = [
        {
            title: "Valentine's Special",
            description: "Romantic dinner for two with complimentary champagne",
            discount: "20% OFF",
            validUntil: "Feb 14, 2024"
        },
        {
            title: "Chef's Tasting Menu",
            description: "7-course culinary journey with wine pairing",
            discount: "15% OFF",
            validUntil: "Limited Time"
        }
    ];
    const testimonials = [
        {
            name: "Sarah Johnson",
            rating: 5,
            comment: "Absolutely phenomenal dining experience! The service was impeccable.",
            restaurant: "Michelin Star Dining",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b765?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        },
        {
            name: "Michael Chen",
            rating: 5,
            comment: "Best sushi in the city! Fresh ingredients and masterful preparation.",
            restaurant: "Sakura Premium Sushi",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        }
    ];
    const filteredRestaurants = restaurants.filter((restaurant)=>restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) || restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()));
    const handleBooking = ()=>{
        setIsLoading(true);
        setTimeout(()=>{
            setIsLoading(false);
            setSelectedRestaurant(null);
            setShowSuccessModal(true);
        }, 2000);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontFamily: "'Inter', sans-serif"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                style: {
                    background: 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(20px)',
                    padding: '20px 0',
                    position: 'sticky',
                    top: 0,
                    zIndex: 1000,
                    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        maxWidth: '1400px',
                        margin: '0 auto',
                        padding: '0 30px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        width: '50px',
                                        height: '50px',
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        borderRadius: '15px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        fontSize: '24px',
                                        boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)'
                                    },
                                    children: "🍽️"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 212,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            style: {
                                                margin: 0,
                                                fontSize: '28px',
                                                fontWeight: '800',
                                                color: '#2d3748',
                                                letterSpacing: '-0.5px'
                                            },
                                            children: "TableReserve"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/demo/page.jsx",
                                            lineNumber: 228,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            style: {
                                                margin: 0,
                                                fontSize: '12px',
                                                color: '#64748b',
                                                fontWeight: '500'
                                            },
                                            children: "Premium Dining Experiences"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/demo/page.jsx",
                                            lineNumber: 237,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 227,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 207,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                gap: '15px',
                                alignItems: 'center'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    style: {
                                        background: 'none',
                                        border: '2px solid #667eea',
                                        color: '#667eea',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        padding: '12px 24px',
                                        borderRadius: '12px',
                                        transition: 'all 0.3s ease',
                                        fontSize: '14px'
                                    },
                                    onMouseEnter: (e)=>{
                                        e.target.style.background = '#667eea';
                                        e.target.style.color = 'white';
                                        e.target.style.transform = 'translateY(-2px)';
                                    },
                                    onMouseLeave: (e)=>{
                                        e.target.style.background = 'none';
                                        e.target.style.color = '#667eea';
                                        e.target.style.transform = 'translateY(0)';
                                    },
                                    children: "Sign In"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 252,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    style: {
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        border: 'none',
                                        color: 'white',
                                        padding: '14px 28px',
                                        borderRadius: '12px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        fontSize: '14px',
                                        boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)'
                                    },
                                    onMouseEnter: (e)=>{
                                        e.target.style.transform = 'translateY(-3px)';
                                        e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                    },
                                    onMouseLeave: (e)=>{
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                    },
                                    children: "Join Premium"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 275,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 247,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/demo/page.jsx",
                    lineNumber: 199,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/demo/page.jsx",
                lineNumber: 189,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '100px 30px',
                    textAlign: 'center',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden'
                },
                className: "jsx-861f8227f013dbb3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            top: '20%',
                            left: '10%',
                            width: '100px',
                            height: '100px',
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: '50%',
                            animation: 'float 6s ease-in-out infinite'
                        },
                        className: "jsx-861f8227f013dbb3"
                    }, void 0, false, {
                        fileName: "[project]/src/app/demo/page.jsx",
                        lineNumber: 310,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            top: '60%',
                            right: '15%',
                            width: '80px',
                            height: '80px',
                            background: 'rgba(255,255,255,0.08)',
                            borderRadius: '50%',
                            animation: 'float 8s ease-in-out infinite reverse'
                        },
                        className: "jsx-861f8227f013dbb3"
                    }, void 0, false, {
                        fileName: "[project]/src/app/demo/page.jsx",
                        lineNumber: 320,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            maxWidth: '1000px',
                            margin: '0 auto',
                            position: 'relative',
                            zIndex: 2
                        },
                        className: "jsx-861f8227f013dbb3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'inline-block',
                                    background: 'rgba(255,255,255,0.2)',
                                    padding: '8px 20px',
                                    borderRadius: '50px',
                                    marginBottom: '30px',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.3)'
                                },
                                className: "jsx-861f8227f013dbb3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        color: 'white'
                                    },
                                    className: "jsx-861f8227f013dbb3",
                                    children: "✨ Premium Dining Experiences"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 346,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/demo/page.jsx",
                                lineNumber: 337,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                style: {
                                    fontSize: 'clamp(3rem, 6vw, 5rem)',
                                    fontWeight: '900',
                                    marginBottom: '25px',
                                    lineHeight: '1.1',
                                    background: 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    letterSpacing: '-1px'
                                },
                                className: "jsx-861f8227f013dbb3",
                                children: [
                                    "Discover Extraordinary",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                        className: "jsx-861f8227f013dbb3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 366,
                                        columnNumber: 25
                                    }, this),
                                    "Culinary Experiences"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/demo/page.jsx",
                                lineNumber: 355,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                                    marginBottom: '50px',
                                    opacity: '0.95',
                                    lineHeight: '1.6',
                                    maxWidth: '700px',
                                    margin: '0 auto 50px auto'
                                },
                                className: "jsx-861f8227f013dbb3",
                                children: "Book tables at world-class restaurants, experience Michelin-starred dining, and create unforgettable memories with our curated selection of premium venues."
                            }, void 0, false, {
                                fileName: "[project]/src/app/demo/page.jsx",
                                lineNumber: 369,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'rgba(255,255,255,0.98)',
                                    borderRadius: '20px',
                                    padding: '30px',
                                    maxWidth: '800px',
                                    margin: '0 auto',
                                    boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255,255,255,0.5)'
                                },
                                className: "jsx-861f8227f013dbb3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                            gap: '20px',
                                            marginBottom: '20px'
                                        },
                                        className: "jsx-861f8227f013dbb3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: 'relative'
                                                },
                                                className: "jsx-861f8227f013dbb3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            position: 'absolute',
                                                            top: '-8px',
                                                            left: '15px',
                                                            background: 'white',
                                                            padding: '0 8px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            color: '#667eea',
                                                            zIndex: 1
                                                        },
                                                        className: "jsx-861f8227f013dbb3",
                                                        children: "Restaurant or Cuisine"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 398,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        placeholder: "Search for restaurants...",
                                                        value: searchQuery,
                                                        onChange: (e)=>setSearchQuery(e.target.value),
                                                        style: {
                                                            width: '100%',
                                                            padding: '18px',
                                                            border: '2px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            transition: 'all 0.3s ease',
                                                            background: 'white'
                                                        },
                                                        onFocus: (e)=>e.target.style.borderColor = '#667eea',
                                                        onBlur: (e)=>e.target.style.borderColor = '#e2e8f0',
                                                        className: "jsx-861f8227f013dbb3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 411,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 397,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: 'relative'
                                                },
                                                className: "jsx-861f8227f013dbb3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            position: 'absolute',
                                                            top: '-8px',
                                                            left: '15px',
                                                            background: 'white',
                                                            padding: '0 8px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            color: '#667eea',
                                                            zIndex: 1
                                                        },
                                                        className: "jsx-861f8227f013dbb3",
                                                        children: "Date"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 431,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "date",
                                                        value: selectedDate,
                                                        onChange: (e)=>setSelectedDate(e.target.value),
                                                        style: {
                                                            width: '100%',
                                                            padding: '18px',
                                                            border: '2px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            transition: 'all 0.3s ease',
                                                            background: 'white'
                                                        },
                                                        onFocus: (e)=>e.target.style.borderColor = '#667eea',
                                                        onBlur: (e)=>e.target.style.borderColor = '#e2e8f0',
                                                        className: "jsx-861f8227f013dbb3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 444,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 430,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: 'relative'
                                                },
                                                className: "jsx-861f8227f013dbb3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            position: 'absolute',
                                                            top: '-8px',
                                                            left: '15px',
                                                            background: 'white',
                                                            padding: '0 8px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            color: '#667eea',
                                                            zIndex: 1
                                                        },
                                                        className: "jsx-861f8227f013dbb3",
                                                        children: "Guests"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 463,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: guests,
                                                        onChange: (e)=>setGuests(e.target.value),
                                                        style: {
                                                            width: '100%',
                                                            padding: '18px',
                                                            border: '2px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            background: 'white',
                                                            transition: 'all 0.3s ease'
                                                        },
                                                        onFocus: (e)=>e.target.style.borderColor = '#667eea',
                                                        onBlur: (e)=>e.target.style.borderColor = '#e2e8f0',
                                                        className: "jsx-861f8227f013dbb3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 1,
                                                                className: "jsx-861f8227f013dbb3",
                                                                children: "1 Guest"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 492,
                                                                columnNumber: 37
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 2,
                                                                className: "jsx-861f8227f013dbb3",
                                                                children: "2 Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 493,
                                                                columnNumber: 37
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 3,
                                                                className: "jsx-861f8227f013dbb3",
                                                                children: "3 Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 494,
                                                                columnNumber: 37
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 4,
                                                                className: "jsx-861f8227f013dbb3",
                                                                children: "4 Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 495,
                                                                columnNumber: 37
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 5,
                                                                className: "jsx-861f8227f013dbb3",
                                                                children: "5+ Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 496,
                                                                columnNumber: 37
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 476,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 462,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 391,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        style: {
                                            width: '100%',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            border: 'none',
                                            color: 'white',
                                            padding: '18px 40px',
                                            borderRadius: '12px',
                                            fontWeight: '700',
                                            cursor: 'pointer',
                                            fontSize: '16px',
                                            transition: 'all 0.3s ease',
                                            boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)'
                                        },
                                        onMouseEnter: (e)=>{
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                        },
                                        onMouseLeave: (e)=>{
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                        },
                                        className: "jsx-861f8227f013dbb3",
                                        children: "🔍 Find Premium Tables"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 500,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/demo/page.jsx",
                                lineNumber: 381,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/demo/page.jsx",
                        lineNumber: 331,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        id: "861f8227f013dbb3",
                        children: "@keyframes float{0%,to{transform:translateY(0)rotate(0)}50%{transform:translateY(-20px)rotate(180deg)}}"
                    }, void 0, false, void 0, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/demo/page.jsx",
                lineNumber: 302,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.98) 100%)',
                    minHeight: '80vh',
                    padding: '80px 30px',
                    backdropFilter: 'blur(20px)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        maxWidth: '1400px',
                        margin: '0 auto'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                marginBottom: '60px',
                                textAlign: 'center'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    style: {
                                        fontSize: '2.5rem',
                                        fontWeight: '800',
                                        color: '#2d3748',
                                        marginBottom: '50px'
                                    },
                                    children: "✨ Exclusive Offers"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 551,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                                        gap: '30px',
                                        marginBottom: '60px'
                                    },
                                    children: featuredOffers.map((offer, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                padding: '30px',
                                                borderRadius: '20px',
                                                color: 'white',
                                                textAlign: 'left',
                                                position: 'relative',
                                                overflow: 'hidden',
                                                boxShadow: '0 15px 35px rgba(102, 126, 234, 0.3)'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        top: '-50px',
                                                        right: '-50px',
                                                        width: '100px',
                                                        height: '100px',
                                                        background: 'rgba(255,255,255,0.1)',
                                                        borderRadius: '50%'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 576,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        background: 'rgba(255,255,255,0.2)',
                                                        padding: '8px 16px',
                                                        borderRadius: '50px',
                                                        display: 'inline-block',
                                                        marginBottom: '15px',
                                                        fontSize: '14px',
                                                        fontWeight: '700'
                                                    },
                                                    children: offer.discount
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 585,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    style: {
                                                        fontSize: '1.5rem',
                                                        fontWeight: '700',
                                                        marginBottom: '10px'
                                                    },
                                                    children: offer.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 596,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    style: {
                                                        opacity: '0.9',
                                                        marginBottom: '15px'
                                                    },
                                                    children: offer.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 603,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    style: {
                                                        fontSize: '12px',
                                                        opacity: '0.8'
                                                    },
                                                    children: [
                                                        "Valid until: ",
                                                        offer.validUntil
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 609,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, index, true, {
                                            fileName: "[project]/src/app/demo/page.jsx",
                                            lineNumber: 566,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 559,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 547,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                gap: '15px',
                                marginBottom: '50px',
                                justifyContent: 'center',
                                flexWrap: 'wrap'
                            },
                            children: [
                                'restaurants',
                                'favorites',
                                'bookings'
                            ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab(tab),
                                    style: {
                                        background: activeTab === tab ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                                        color: activeTab === tab ? 'white' : '#64748b',
                                        border: activeTab === tab ? 'none' : '2px solid #e2e8f0',
                                        padding: '15px 30px',
                                        borderRadius: '15px',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        textTransform: 'capitalize',
                                        fontSize: '16px',
                                        boxShadow: activeTab === tab ? '0 8px 16px rgba(102, 126, 234, 0.3)' : '0 4px 8px rgba(0,0,0,0.1)'
                                    },
                                    onMouseEnter: (e)=>{
                                        if (activeTab !== tab) {
                                            e.target.style.borderColor = '#667eea';
                                            e.target.style.color = '#667eea';
                                        }
                                        e.target.style.transform = 'translateY(-2px)';
                                    },
                                    onMouseLeave: (e)=>{
                                        if (activeTab !== tab) {
                                            e.target.style.borderColor = '#e2e8f0';
                                            e.target.style.color = '#64748b';
                                        }
                                        e.target.style.transform = 'translateY(0)';
                                    },
                                    children: [
                                        tab === 'restaurants' && '🍽️',
                                        tab === 'favorites' && '❤️',
                                        tab === 'bookings' && '📅',
                                        ' ' + tab
                                    ]
                                }, tab, true, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 629,
                                    columnNumber: 29
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 621,
                            columnNumber: 21
                        }, this),
                        activeTab === 'restaurants' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                                gap: '40px'
                            },
                            children: filteredRestaurants.map((restaurant)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: 'white',
                                        borderRadius: '25px',
                                        overflow: 'hidden',
                                        boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                                        transition: 'all 0.4s ease',
                                        cursor: 'pointer',
                                        border: '1px solid rgba(255,255,255,0.8)',
                                        position: 'relative'
                                    },
                                    onMouseEnter: (e)=>{
                                        e.currentTarget.style.transform = 'translateY(-10px)';
                                        e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
                                    },
                                    onMouseLeave: (e)=>{
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
                                    },
                                    onClick: ()=>setSelectedRestaurant(restaurant),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                position: 'relative',
                                                height: '280px',
                                                overflow: 'hidden'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    src: restaurant.image,
                                                    alt: restaurant.name,
                                                    width: 400,
                                                    height: 280,
                                                    style: {
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                        transition: 'transform 0.4s ease'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 707,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        bottom: 0,
                                                        left: 0,
                                                        right: 0,
                                                        height: '50%',
                                                        background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                                                        zIndex: 1
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 720,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        top: '20px',
                                                        left: '20px',
                                                        zIndex: 2
                                                    },
                                                    children: restaurant.available ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            background: 'rgba(34, 197, 94, 0.9)',
                                                            color: 'white',
                                                            padding: '8px 16px',
                                                            borderRadius: '50px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            backdropFilter: 'blur(10px)'
                                                        },
                                                        children: "✓ Available Today"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 738,
                                                        columnNumber: 49
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            background: 'rgba(239, 68, 68, 0.9)',
                                                            color: 'white',
                                                            padding: '8px 16px',
                                                            borderRadius: '50px',
                                                            fontSize: '12px',
                                                            fontWeight: '600',
                                                            backdropFilter: 'blur(10px)'
                                                        },
                                                        children: "⏰ Fully Booked"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 750,
                                                        columnNumber: 49
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 731,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        top: '20px',
                                                        right: '20px',
                                                        background: 'rgba(255,255,255,0.95)',
                                                        padding: '8px 12px',
                                                        borderRadius: '50px',
                                                        fontSize: '14px',
                                                        fontWeight: '700',
                                                        color: '#2d3748',
                                                        zIndex: 2,
                                                        backdropFilter: 'blur(10px)'
                                                    },
                                                    children: [
                                                        "⭐ ",
                                                        restaurant.rating
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 765,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        bottom: '20px',
                                                        left: '20px',
                                                        right: '20px',
                                                        color: 'white',
                                                        zIndex: 2
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'flex-end'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        style: {
                                                                            margin: '0 0 5px 0',
                                                                            fontSize: '1.25rem',
                                                                            fontWeight: '700'
                                                                        },
                                                                        children: restaurant.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                                        lineNumber: 796,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        style: {
                                                                            margin: 0,
                                                                            fontSize: '14px',
                                                                            opacity: '0.9'
                                                                        },
                                                                        children: [
                                                                            "📍 ",
                                                                            restaurant.location
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                                        lineNumber: 803,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 795,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    background: 'rgba(255,255,255,0.2)',
                                                                    padding: '6px 12px',
                                                                    borderRadius: '50px',
                                                                    fontSize: '14px',
                                                                    fontWeight: '700',
                                                                    backdropFilter: 'blur(10px)'
                                                                },
                                                                children: restaurant.price
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 811,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 790,
                                                        columnNumber: 45
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 782,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/demo/page.jsx",
                                            lineNumber: 702,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                padding: '30px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'flex-start',
                                                        marginBottom: '15px'
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                style: {
                                                                    margin: '0 0 8px 0',
                                                                    color: '#667eea',
                                                                    fontSize: '14px',
                                                                    fontWeight: '600'
                                                                },
                                                                children: restaurant.cuisine
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 833,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                style: {
                                                                    margin: '0 0 8px 0',
                                                                    color: '#64748b',
                                                                    fontSize: '14px'
                                                                },
                                                                children: [
                                                                    "👨‍🍳 ",
                                                                    restaurant.chef
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 841,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                style: {
                                                                    margin: 0,
                                                                    color: '#64748b',
                                                                    fontSize: '13px'
                                                                },
                                                                children: [
                                                                    "💬 ",
                                                                    restaurant.reviews.toLocaleString(),
                                                                    " reviews"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 848,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 832,
                                                        columnNumber: 45
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 826,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        background: '#f8fafc',
                                                        padding: '15px',
                                                        borderRadius: '12px',
                                                        marginBottom: '20px'
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            style: {
                                                                margin: '0 0 8px 0',
                                                                fontSize: '13px',
                                                                fontWeight: '600',
                                                                color: '#2d3748'
                                                            },
                                                            children: [
                                                                "🌟 ",
                                                                restaurant.specialty
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/demo/page.jsx",
                                                            lineNumber: 864,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                display: 'flex',
                                                                gap: '15px',
                                                                fontSize: '12px',
                                                                color: '#64748b'
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "🎭 ",
                                                                        restaurant.ambiance
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                                    lineNumber: 878,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "👔 ",
                                                                        restaurant.dress_code
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                                    lineNumber: 879,
                                                                    columnNumber: 49
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/demo/page.jsx",
                                                            lineNumber: 872,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 858,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    style: {
                                                        width: '100%',
                                                        background: restaurant.available ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
                                                        color: restaurant.available ? 'white' : '#64748b',
                                                        border: 'none',
                                                        padding: '16px',
                                                        borderRadius: '12px',
                                                        fontWeight: '700',
                                                        cursor: restaurant.available ? 'pointer' : 'not-allowed',
                                                        transition: 'all 0.3s ease',
                                                        fontSize: '16px',
                                                        boxShadow: restaurant.available ? '0 8px 16px rgba(102, 126, 234, 0.3)' : 'none'
                                                    },
                                                    disabled: !restaurant.available,
                                                    onMouseEnter: (e)=>{
                                                        if (restaurant.available) {
                                                            e.target.style.transform = 'translateY(-2px)';
                                                            e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                                        }
                                                    },
                                                    onMouseLeave: (e)=>{
                                                        if (restaurant.available) {
                                                            e.target.style.transform = 'translateY(0)';
                                                            e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                                        }
                                                    },
                                                    children: restaurant.available ? '🍽️ Reserve Table' : '❌ Fully Booked'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 883,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/demo/page.jsx",
                                            lineNumber: 825,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, restaurant.id, true, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 680,
                                    columnNumber: 33
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 674,
                            columnNumber: 25
                        }, this),
                        selectedRestaurant && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0,0,0,0.7)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 2000,
                                padding: '20px',
                                backdropFilter: 'blur(10px)'
                            },
                            onClick: ()=>setSelectedRestaurant(null),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'white',
                                    borderRadius: '25px',
                                    padding: '40px',
                                    maxWidth: '600px',
                                    width: '100%',
                                    maxHeight: '90vh',
                                    overflow: 'auto',
                                    boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
                                    position: 'relative'
                                },
                                onClick: (e)=>e.stopPropagation(),
                                className: "jsx-6b40e973f05ed442",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            marginBottom: '30px',
                                            textAlign: 'center'
                                        },
                                        className: "jsx-6b40e973f05ed442",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: '80px',
                                                    height: '80px',
                                                    borderRadius: '50%',
                                                    overflow: 'hidden',
                                                    margin: '0 auto 20px auto',
                                                    border: '4px solid #667eea'
                                                },
                                                className: "jsx-6b40e973f05ed442",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    src: selectedRestaurant.image,
                                                    alt: selectedRestaurant.name,
                                                    width: 80,
                                                    height: 80,
                                                    style: {
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 966,
                                                    columnNumber: 41
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 958,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                style: {
                                                    margin: '0 0 10px 0',
                                                    fontSize: '2rem',
                                                    fontWeight: '800',
                                                    color: '#2d3748'
                                                },
                                                className: "jsx-6b40e973f05ed442",
                                                children: [
                                                    "Reserve at ",
                                                    selectedRestaurant.name
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 978,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    margin: 0,
                                                    color: '#667eea',
                                                    fontWeight: '600'
                                                },
                                                className: "jsx-6b40e973f05ed442",
                                                children: [
                                                    selectedRestaurant.cuisine,
                                                    " • ⭐ ",
                                                    selectedRestaurant.rating
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 986,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 954,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setSelectedRestaurant(null),
                                        style: {
                                            position: 'absolute',
                                            top: '20px',
                                            right: '20px',
                                            background: '#f1f5f9',
                                            border: 'none',
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            fontSize: '20px',
                                            cursor: 'pointer',
                                            color: '#64748b',
                                            transition: 'all 0.3s ease'
                                        },
                                        onMouseEnter: (e)=>{
                                            e.target.style.background = '#e2e8f0';
                                            e.target.style.color = '#2d3748';
                                        },
                                        onMouseLeave: (e)=>{
                                            e.target.style.background = '#f1f5f9';
                                            e.target.style.color = '#64748b';
                                        },
                                        className: "jsx-6b40e973f05ed442",
                                        children: "×"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 995,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                                            gap: '25px',
                                            marginBottom: '30px'
                                        },
                                        className: "jsx-6b40e973f05ed442",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-6b40e973f05ed442",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: 'block',
                                                            marginBottom: '10px',
                                                            fontWeight: '700',
                                                            color: '#2d3748',
                                                            fontSize: '14px'
                                                        },
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: "📅 Select Date"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1030,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "date",
                                                        value: selectedDate,
                                                        onChange: (e)=>setSelectedDate(e.target.value),
                                                        style: {
                                                            width: '100%',
                                                            padding: '16px',
                                                            border: '2px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            transition: 'all 0.3s ease'
                                                        },
                                                        onFocus: (e)=>e.target.style.borderColor = '#667eea',
                                                        onBlur: (e)=>e.target.style.borderColor = '#e2e8f0',
                                                        className: "jsx-6b40e973f05ed442"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1039,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 1029,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-6b40e973f05ed442",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: 'block',
                                                            marginBottom: '10px',
                                                            fontWeight: '700',
                                                            color: '#2d3748',
                                                            fontSize: '14px'
                                                        },
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: "🕐 Select Time"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1058,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: selectedTime,
                                                        onChange: (e)=>setSelectedTime(e.target.value),
                                                        style: {
                                                            width: '100%',
                                                            padding: '16px',
                                                            border: '2px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            background: 'white',
                                                            transition: 'all 0.3s ease'
                                                        },
                                                        onFocus: (e)=>e.target.style.borderColor = '#667eea',
                                                        onBlur: (e)=>e.target.style.borderColor = '#e2e8f0',
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "",
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "Choose time slot"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1083,
                                                                columnNumber: 45
                                                            }, this),
                                                            timeSlots.map((time)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: time,
                                                                    className: "jsx-6b40e973f05ed442",
                                                                    children: time
                                                                }, time, false, {
                                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                                    lineNumber: 1085,
                                                                    columnNumber: 49
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1067,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 1057,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    gridColumn: 'span 2'
                                                },
                                                className: "jsx-6b40e973f05ed442",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: 'block',
                                                            marginBottom: '10px',
                                                            fontWeight: '700',
                                                            color: '#2d3748',
                                                            fontSize: '14px'
                                                        },
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: "👥 Number of Guests"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1091,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: guests,
                                                        onChange: (e)=>setGuests(e.target.value),
                                                        style: {
                                                            width: '100%',
                                                            padding: '16px',
                                                            border: '2px solid #e2e8f0',
                                                            borderRadius: '12px',
                                                            fontSize: '16px',
                                                            outline: 'none',
                                                            background: 'white',
                                                            transition: 'all 0.3s ease'
                                                        },
                                                        onFocus: (e)=>e.target.style.borderColor = '#667eea',
                                                        onBlur: (e)=>e.target.style.borderColor = '#e2e8f0',
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 1,
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "1 Guest"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1116,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 2,
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "2 Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1117,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 3,
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "3 Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1118,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 4,
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "4 Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1119,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: 5,
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "5+ Guests"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1120,
                                                                columnNumber: 45
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1100,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 1090,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1023,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            background: '#f8fafc',
                                            padding: '20px',
                                            borderRadius: '15px',
                                            marginBottom: '30px'
                                        },
                                        className: "jsx-6b40e973f05ed442",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                style: {
                                                    margin: '0 0 15px 0',
                                                    color: '#2d3748',
                                                    fontWeight: '700'
                                                },
                                                className: "jsx-6b40e973f05ed442",
                                                children: "Reservation Details"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 1132,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'grid',
                                                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                                    gap: '15px',
                                                    fontSize: '14px'
                                                },
                                                className: "jsx-6b40e973f05ed442",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "🌟 Specialty:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1146,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6b40e973f05ed442"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1146,
                                                                columnNumber: 75
                                                            }, this),
                                                            selectedRestaurant.specialty
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1145,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "🎭 Ambiance:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1150,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6b40e973f05ed442"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1150,
                                                                columnNumber: 74
                                                            }, this),
                                                            selectedRestaurant.ambiance
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1149,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "👔 Dress Code:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1154,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6b40e973f05ed442"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1154,
                                                                columnNumber: 76
                                                            }, this),
                                                            selectedRestaurant.dress_code
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1153,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-6b40e973f05ed442",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                className: "jsx-6b40e973f05ed442",
                                                                children: "👨‍🍳 Chef:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1158,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                                                                className: "jsx-6b40e973f05ed442"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/demo/page.jsx",
                                                                lineNumber: 1158,
                                                                columnNumber: 73
                                                            }, this),
                                                            selectedRestaurant.chef
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/demo/page.jsx",
                                                        lineNumber: 1157,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/demo/page.jsx",
                                                lineNumber: 1139,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1126,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleBooking,
                                        disabled: isLoading || !selectedDate || !selectedTime,
                                        style: {
                                            width: '100%',
                                            background: isLoading || !selectedDate || !selectedTime ? '#e2e8f0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            color: isLoading || !selectedDate || !selectedTime ? '#64748b' : 'white',
                                            border: 'none',
                                            padding: '18px',
                                            borderRadius: '15px',
                                            fontWeight: '700',
                                            fontSize: '16px',
                                            cursor: isLoading || !selectedDate || !selectedTime ? 'not-allowed' : 'pointer',
                                            transition: 'all 0.3s ease',
                                            boxShadow: isLoading || !selectedDate || !selectedTime ? 'none' : '0 8px 16px rgba(102, 126, 234, 0.3)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '10px'
                                        },
                                        onMouseEnter: (e)=>{
                                            if (!isLoading && selectedDate && selectedTime) {
                                                e.target.style.transform = 'translateY(-2px)';
                                                e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                            }
                                        },
                                        onMouseLeave: (e)=>{
                                            if (!isLoading && selectedDate && selectedTime) {
                                                e.target.style.transform = 'translateY(0)';
                                                e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                            }
                                        },
                                        className: "jsx-6b40e973f05ed442",
                                        children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        width: '20px',
                                                        height: '20px',
                                                        border: '2px solid #64748b',
                                                        borderTop: '2px solid white',
                                                        borderRadius: '50%',
                                                        animation: 'spin 1s linear infinite'
                                                    },
                                                    className: "jsx-6b40e973f05ed442"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 1203,
                                                    columnNumber: 45
                                                }, this),
                                                "Processing Reservation..."
                                            ]
                                        }, void 0, true) : '🎉 Confirm Premium Reservation'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1164,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        id: "6b40e973f05ed442",
                                        children: "@keyframes spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}"
                                    }, void 0, false, void 0, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/demo/page.jsx",
                                lineNumber: 941,
                                columnNumber: 29
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 925,
                            columnNumber: 25
                        }, this),
                        showSuccessModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0,0,0,0.7)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 2000,
                                padding: '20px',
                                backdropFilter: 'blur(10px)'
                            },
                            onClick: ()=>setShowSuccessModal(false),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'white',
                                    borderRadius: '25px',
                                    padding: '50px',
                                    maxWidth: '500px',
                                    width: '100%',
                                    textAlign: 'center',
                                    boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
                                },
                                onClick: (e)=>e.stopPropagation(),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: '4rem',
                                            marginBottom: '20px'
                                        },
                                        children: "🎉"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1256,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            margin: '0 0 15px 0',
                                            fontSize: '2rem',
                                            fontWeight: '800',
                                            color: '#2d3748'
                                        },
                                        children: "Reservation Confirmed!"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1262,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            margin: '0 0 30px 0',
                                            color: '#64748b',
                                            fontSize: '1.1rem'
                                        },
                                        children: "Your table has been successfully reserved. You'll receive a confirmation email shortly."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1270,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowSuccessModal(false),
                                        style: {
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '15px 30px',
                                            borderRadius: '12px',
                                            fontWeight: '700',
                                            cursor: 'pointer',
                                            fontSize: '16px',
                                            boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)',
                                            transition: 'all 0.3s ease'
                                        },
                                        onMouseEnter: (e)=>{
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                        },
                                        onMouseLeave: (e)=>{
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                        },
                                        children: "✨ Perfect!"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/demo/page.jsx",
                                        lineNumber: 1277,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/demo/page.jsx",
                                lineNumber: 1246,
                                columnNumber: 29
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 1230,
                            columnNumber: 25
                        }, this),
                        activeTab === 'favorites' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                textAlign: 'center',
                                padding: '80px 20px',
                                color: '#64748b'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '5rem',
                                        marginBottom: '30px'
                                    },
                                    children: "💝"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1313,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        margin: '0 0 15px 0',
                                        color: '#2d3748',
                                        fontSize: '2rem',
                                        fontWeight: '700'
                                    },
                                    children: "Your Favorite Places"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1319,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '1.1rem',
                                        marginBottom: '30px'
                                    },
                                    children: "Start exploring premium restaurants and save your favorites for quick booking!"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1327,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab('restaurants'),
                                    style: {
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        color: 'white',
                                        border: 'none',
                                        padding: '15px 30px',
                                        borderRadius: '12px',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        fontSize: '16px',
                                        boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)',
                                        transition: 'all 0.3s ease'
                                    },
                                    onMouseEnter: (e)=>{
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                    },
                                    onMouseLeave: (e)=>{
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                    },
                                    children: "🍽️ Explore Restaurants"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1333,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 1308,
                            columnNumber: 25
                        }, this),
                        activeTab === 'bookings' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                textAlign: 'center',
                                padding: '80px 20px',
                                color: '#64748b'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '5rem',
                                        marginBottom: '30px'
                                    },
                                    children: "📋"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1367,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        margin: '0 0 15px 0',
                                        color: '#2d3748',
                                        fontSize: '2rem',
                                        fontWeight: '700'
                                    },
                                    children: "Your Reservations"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1373,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '1.1rem',
                                        marginBottom: '30px'
                                    },
                                    children: "Your premium dining reservations will appear here. Book your first table to get started!"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1381,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab('restaurants'),
                                    style: {
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        color: 'white',
                                        border: 'none',
                                        padding: '15px 30px',
                                        borderRadius: '12px',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        fontSize: '16px',
                                        boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)',
                                        transition: 'all 0.3s ease'
                                    },
                                    onMouseEnter: (e)=>{
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 12px 24px rgba(102, 126, 234, 0.4)';
                                    },
                                    onMouseLeave: (e)=>{
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.3)';
                                    },
                                    children: "🎯 Make First Reservation"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1387,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 1362,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                marginTop: '80px',
                                textAlign: 'center'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    style: {
                                        fontSize: '2.5rem',
                                        fontWeight: '800',
                                        color: '#2d3748',
                                        marginBottom: '50px'
                                    },
                                    children: "💬 What Our Diners Say"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1420,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                                        gap: '30px'
                                    },
                                    children: testimonials.map((testimonial, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                background: 'white',
                                                padding: '30px',
                                                borderRadius: '20px',
                                                boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                                                textAlign: 'left',
                                                border: '1px solid rgba(255,255,255,0.8)'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        marginBottom: '15px'
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            src: testimonial.avatar,
                                                            alt: testimonial.name,
                                                            width: 50,
                                                            height: 50,
                                                            style: {
                                                                borderRadius: '50%',
                                                                marginRight: '15px'
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/demo/page.jsx",
                                                            lineNumber: 1447,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    style: {
                                                                        margin: 0,
                                                                        color: '#2d3748',
                                                                        fontWeight: '700'
                                                                    },
                                                                    children: testimonial.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                                    lineNumber: 1458,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        color: '#fbbf24',
                                                                        fontSize: '14px'
                                                                    },
                                                                    children: '⭐'.repeat(testimonial.rating)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                                    lineNumber: 1465,
                                                                    columnNumber: 45
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/demo/page.jsx",
                                                            lineNumber: 1457,
                                                            columnNumber: 41
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 1442,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    style: {
                                                        margin: '0 0 15px 0',
                                                        color: '#64748b',
                                                        lineHeight: '1.6',
                                                        fontStyle: 'italic'
                                                    },
                                                    children: [
                                                        '"',
                                                        testimonial.comment,
                                                        '"'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 1473,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    style: {
                                                        margin: 0,
                                                        color: '#667eea',
                                                        fontSize: '14px',
                                                        fontWeight: '600'
                                                    },
                                                    children: [
                                                        "Dined at ",
                                                        testimonial.restaurant
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/demo/page.jsx",
                                                    lineNumber: 1481,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, index, true, {
                                            fileName: "[project]/src/app/demo/page.jsx",
                                            lineNumber: 1434,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/demo/page.jsx",
                                    lineNumber: 1428,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/demo/page.jsx",
                            lineNumber: 1416,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/demo/page.jsx",
                    lineNumber: 542,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/demo/page.jsx",
                lineNumber: 536,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/demo/page.jsx",
        lineNumber: 183,
        columnNumber: 9
    }, this);
};
const __TURBOPACK__default__export__ = DemoPage;
}}),
"[project]/src/app/demo/page.jsx [app-rsc] (ecmascript, Next.js server component, client modules ssr)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=src_app_demo_page_jsx_77ddbc._.js.map