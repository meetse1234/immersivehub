"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { 
    Plus, 
    Minus, 
    RotateCcw, 
    Maximize2, 
    X, 
    Smartphone, 
    Download,
    Play,
    Pause
} from "lucide-react"

// --- Global Type Declarations ---
declare global {
    interface Window {
        pannellum: any;
        lastYaw: number; 
    }
}

// --- Button Component ---
const Button = ({ children, onClick, className, title, disabled = false }: any) => (
    <button 
        onClick={onClick} 
        className={`flex items-center justify-center rounded-full transition duration-150 ease-in-out ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        title={title}
        disabled={disabled}
    >
        {children}
    </button>
);

// --- Pannellum Viewer Component ---
interface PannellumViewerProps {
    imageUrl: string
    onClose: () => void
    isSmallPreview?: boolean
}

export function PannellumViewer({ imageUrl, onClose, isSmallPreview = false }: PannellumViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [isFullscreen, setIsFullscreen] = useState(!isSmallPreview)
    const [isLoading, setIsLoading] = useState(true)
    const [loadProgress, setLoadProgress] = useState(0)
    const [gyroEnabled, setGyroEnabled] = useState(false)
    const [autoRotate, setAutoRotate] = useState(true) 
    const [showHelp, setShowHelp] = useState(false)
    const pannellumRef = useRef<any>(null)
    const [gyroErrorMessage, setGyroErrorMessage] = useState<string | null>(null); 
   
    // Gyro state for custom control
    const initialYawRef = useRef<number | null>(null);
    const initialAlphaRef = useRef<number | null>(null);
    const lastUpdateTimeRef = useRef(0);
    const VELOCITY = 0.05; // Smoothing factor (lower is smoother)

    // State to track Gyro permission status (for iOS 13+ devices)
    const [permissionState, setPermissionState] = useState<'pending' | 'granted' | 'denied' | 'notsupported'>(
        typeof window === "undefined" ? 'notsupported' : 
        (typeof DeviceOrientationEvent !== 'undefined' && typeof (DeviceOrientationEvent as any).requestPermission === "function") ? 'pending' : 'granted'
    );
    
    const showTemporaryError = (message: string) => {
        setGyroErrorMessage(message);
        setTimeout(() => setGyroErrorMessage(null), 3000);
    }

    // Gyro/Rotate Control Functions
    const toggleAutoRotate = useCallback(() => {
        if (!pannellumRef.current || isLoading) {
            showTemporaryError("Viewer is still loading. Please wait.");
            return;
        }

        try {
            const isRotating = !autoRotate;
            
            if (typeof pannellumRef.current.setAutorotate === 'function') {
                pannellumRef.current.setAutorotate(isRotating ? -1 : 0);
            } else if (typeof pannellumRef.current.setConfig === 'function') {
                pannellumRef.current.setConfig({
                    autoRotate: isRotating ? -1 : 0
                });
            } else {
                showTemporaryError("Auto-rotate control not available.");
                return;
            }
            
            setAutoRotate(isRotating);
            if (isRotating && gyroEnabled) {
                setGyroEnabled(false); 
            }
        } catch (error) {
            console.error("Auto-rotate toggle error:", error);
            showTemporaryError("Failed to toggle auto-rotate.");
        }
    }, [autoRotate, gyroEnabled, isLoading]); 

    // Custom Gyroscope Handler
    const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
        if (!gyroEnabled || !pannellumRef.current || !event.alpha || !event.beta || !event.gamma) return;
        
        const viewer = pannellumRef.current;
        const now = performance.now();
        const deltaTime = (now - lastUpdateTimeRef.current) / 1000;
        lastUpdateTimeRef.current = now;

        if (initialAlphaRef.current === null) {
            initialYawRef.current = viewer.getYaw();
            initialAlphaRef.current = event.alpha;
            return; 
        }

        let alpha = event.alpha;
        let beta = event.beta;
        let gamma = event.gamma;

        if (event.absolute) { 
            if (window.orientation !== undefined) {
                switch (window.orientation) {
                    case 90: 
                        [alpha, beta, gamma] = [alpha, -gamma, beta];
                        break;
                    case -90: 
                        [alpha, beta, gamma] = [alpha, gamma, -beta];
                        break;
                    case 180: 
                        [alpha, beta, gamma] = [alpha + 180, -beta, -gamma];
                        break;
                }
            } else {
                [alpha, beta, gamma] = [alpha, -beta, -gamma];
            }
        }

        let currentAlpha = alpha;
        let initialAlpha = initialAlphaRef.current as number;
        let deltaAlpha = initialAlpha - currentAlpha;
        
        if (deltaAlpha > 180) deltaAlpha -= 360;
        if (deltaAlpha < -180) deltaAlpha += 360;
        
        const targetYaw = (initialYawRef.current as number) + deltaAlpha;
        const targetPitch = beta; 
        
        let currentYaw = viewer.getYaw();
        let smoothedYaw = currentYaw + (targetYaw - currentYaw) * VELOCITY;
        
        viewer.setYaw(smoothedYaw, 0); 
        viewer.setPitch(targetPitch * 0.5, 0); 
    }, [gyroEnabled]); 

    const toggleGyro = useCallback(async () => { 
        setGyroErrorMessage(null); 

        if (!pannellumRef.current || isLoading) {
            showTemporaryError("Viewer is initializing. Please wait for the image to fully load.");
            return;
        }

        if (gyroEnabled) {
            setGyroEnabled(false);
            return;
        }

        // ENABLE GYRO
        const canProceed = await requestPermissionAndEnable();
        if (!canProceed) return;

        try {
            setGyroEnabled(true);
            if (autoRotate) toggleAutoRotate(); 
        } catch (e) {
            console.error("Custom Gyro failed to attach listener.", e);
            setGyroEnabled(false);
            showTemporaryError("Gyro failed. Ensure you are on HTTPS and your device supports it.");
        }
    }, [isLoading, gyroEnabled, autoRotate, toggleAutoRotate]);
    
    const requestPermissionAndEnable = async () => {
        if (permissionState === 'pending' && typeof DeviceOrientationEvent !== 'undefined' && typeof (DeviceOrientationEvent as any).requestPermission === "function") {
            try {
                const permission = await (DeviceOrientationEvent as any).requestPermission();
                
                if (permission === "granted") {
                    setPermissionState('granted');
                    return true;
                } else {
                    setPermissionState('denied');
                    showTemporaryError("Permission denied. Check device/browser settings.");
                    return false;
                }
            } catch (error) {
                setPermissionState('denied');
                showTemporaryError("Gyro request failed due to system error.");
                return false;
            }
        }
        
        return permissionState === 'granted' || permissionState === 'notsupported';
    }

    // Utility Handlers
    const handleZoomIn = useCallback(() => {
        if (pannellumRef.current) {
            const currentHfov = pannellumRef.current.getHfov()
            pannellumRef.current.setHfov(Math.max(50, currentHfov - 10), false, 500)
        }
    }, []);

    const handleZoomOut = useCallback(() => {
        if (pannellumRef.current) {
            const currentHfov = pannellumRef.current.getHfov()
            pannellumRef.current.setHfov(Math.min(120, currentHfov + 10), false, 500)
        }
    }, []);

    const handleReset = useCallback(() => {
        if (pannellumRef.current) {
            pannellumRef.current.lookAt(0, 0, 100, 1000)
        }
    }, []);

    // EFFECT: Manage Custom Gyro Listener
    useEffect(() => {
        if (gyroEnabled) {
            window.addEventListener('deviceorientation', handleOrientation);
            initialAlphaRef.current = null;
            initialYawRef.current = null;
        } else {
            window.removeEventListener('deviceorientation', handleOrientation);
            initialAlphaRef.current = null;
            initialYawRef.current = null;
        }

        return () => {
            window.removeEventListener('deviceorientation', handleOrientation);
        }
    }, [gyroEnabled, handleOrientation]);

    // Pannellum Initialization Effect
    useEffect(() => {
        if (!containerRef.current || typeof window === "undefined") return

        const scriptId = "pannellum-script";
        const linkId = "pannellum-style";

        // Load Pannellum JS
        let script = document.getElementById(scriptId) as HTMLScriptElement;
        if (!script) {
            script = document.createElement("script")
            script.id = scriptId;
            script.src = "https://cdn.pannellum.org/2.5/pannellum.js"
            script.async = true
            document.head.appendChild(script);
        }
        
        // Load Pannellum CSS
        if (!document.getElementById(linkId)) {
            const link = document.createElement("link")
            link.id = linkId;
            link.rel = "stylesheet"
            link.href = "https://cdn.pannellum.org/2.5/pannellum.css"
            document.head.appendChild(link)
        }

        const initPannellum = () => {
            if (!window.pannellum || pannellumRef.current) return;

            let progressInterval: number;

            // Start simulated loading progress
            progressInterval = window.setInterval(() => {
                setLoadProgress((prev) => {
                    if (prev >= 90) {
                        clearInterval(progressInterval);
                        return 90
                    }
                    return Math.min(90, prev + Math.random() * 5); 
                })
            }, 300)

            const viewer = window.pannellum.viewer(containerRef.current, {
                type: "equirectangular",
                panorama: imageUrl,
                autoLoad: true,
                showControls: false, 
                mouseZoom: true,
                doubleClickZoom: true,
                autoRotate: -1, 
                autoRotateInactivityDelay: 3000,
                yaw: 0,
                pitch: 0,
                hfov: 100,
                minHfov: 50,
                maxHfov: 120,
                gyro: false, 
            })

            pannellumRef.current = viewer

            // Sync initial autoRotate state
            try {
                const config = viewer.getConfig();
                setAutoRotate(config && config.autoRotate !== 0);
            } catch (error) {
                console.log("Could not get initial autoRotate state:", error);
                setAutoRotate(false);
            }

            // Add listener for manual interaction to stop auto-rotate
            const stopAutoRotateOnInteraction = () => { 
                try {
                    if (pannellumRef.current && pannellumRef.current.getConfig().autoRotate !== 0) {
                        toggleAutoRotate(); 
                    }
                } catch (error) {
                    console.log("Could not stop auto-rotate on interaction:", error);
                }
            };
            viewer.on("mousedown", stopAutoRotateOnInteraction);
            viewer.on("touchstart", stopAutoRotateOnInteraction);

            viewer.on("load", () => {
                setLoadProgress(100)
                setTimeout(() => setIsLoading(false), 300) 
                clearInterval(progressInterval);
            })

            viewer.on("error", (error: string) => {
                console.error("[v1] Pannellum error:", error)
                setIsLoading(false)
                clearInterval(progressInterval);
            })
        };

        if (window.pannellum) {
            initPannellum();
        } else {
            script.addEventListener('load', initPannellum);
        }

        return () => {
            if (pannellumRef.current) {
                pannellumRef.current.destroy()
                pannellumRef.current = null;
            }
            script.removeEventListener('load', initPannellum);
        }
    }, [imageUrl, autoRotate, toggleAutoRotate]) 

    // EFFECT to handle viewport resizing
    useEffect(() => {
        if (typeof window === "undefined") return;

        const handleResize = () => {
            if (pannellumRef.current) {
                pannellumRef.current.getRenderer().resize(); 
            }
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // --- SMALL PREVIEW JSX ---
    if (!isFullscreen) {
        return (
            <div
                ref={containerRef}
                className="relative w-full bg-black rounded-lg overflow-hidden border-2 border-blue-500/30 hover:border-blue-500/50 transition"
                style={{ height: "300px" }}
            >
                {isLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-10">
                        <Download className="w-8 h-8 text-blue-500 mb-3 animate-bounce" />
                        <p className="text-white text-sm mb-2">Loading 360° Image</p>
                        <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 transition-all" style={{ width: `${loadProgress}%` }} />
                        </div>
                        <p className="text-white/60 text-xs mt-2">{Math.round(loadProgress)}%</p>
                    </div>
                )}

                {/* Small preview controls */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/80 backdrop-blur-md p-2 rounded-full z-20 border border-white/20">
                    <Button
                        onClick={handleZoomOut}
                        className="text-white hover:bg-white/20 hover:text-blue-300 h-8 w-8 p-0"
                        title="Zoom Out"
                    >
                        <Minus className="w-5 h-5" />
                    </Button>

                    <Button 
                        onClick={handleReset} 
                        className="text-white hover:bg-white/20 hover:text-blue-300 h-8 w-8 p-0"
                        title="Reset View"
                    >
                        <RotateCcw className="w-5 h-5" />
                    </Button>

                    <Button 
                        onClick={handleZoomIn} 
                        className="text-white hover:bg-white/20 hover:text-blue-300 h-8 w-8 p-0"
                        title="Zoom In"
                    >
                        <Plus className="w-5 h-5" />
                    </Button>

                    <div className="w-px bg-white/40" />

                    <Button
                        onClick={() => setIsFullscreen(true)}
                        className="text-white hover:bg-white/20 hover:text-blue-300 h-8 w-8 p-0"
                        title="Maximize"
                    >
                        <Maximize2 className="w-5 h-5" />
                    </Button>
                </div>

                <div className="absolute top-2 left-2 text-white text-xs bg-black/80 backdrop-blur-md px-2 py-1 rounded z-20 border border-white/20">
                    Click maximize to expand
                </div>
            </div>
        )
    }

    // --- FULLSCREEN JSX ---
    return (
        <div className="fixed inset-0 bg-black z-50 overflow-hidden">
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-40">
                    <Download className="w-12 h-12 text-blue-500 mb-4 animate-bounce" />
                    <p className="text-white text-lg mb-4">Loading 360° Image</p>
                    <div className="w-48 h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 transition-all" style={{ width: `${loadProgress}%` }} />
                    </div>
                    <p className="text-white/60 text-sm mt-4">{Math.round(loadProgress)}%</p>
                </div>
            )}

            {/* Viewer Container - Full Screen */}
            <div 
                ref={containerRef} 
                className="absolute inset-0" 
            />

            {/* Top Controls */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-50">
                <div className="flex items-center gap-3">
                    <div className="text-white text-sm bg-black/80 backdrop-blur-md px-3 py-2 rounded-lg shadow-lg max-w-xs text-xs border border-white/20">
                        {gyroEnabled ? (
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                <span>Gyro Enabled - Move your device</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                                <span>Drag to rotate • Scroll to zoom</span>
                            </div>
                        )}
                    </div>
                    
                    {/* Quick Help Button */}
                    <button
                        onClick={() => setShowHelp(true)}
                        className="text-white hover:text-blue-300 bg-black/80 backdrop-blur-md px-3 py-2 rounded text-sm border border-white/20 hover:border-blue-300 transition-all"
                        title="Show help"
                    >
                        ?
                    </button>
                </div>

                <Button 
                    onClick={onClose} 
                    className="text-white hover:bg-white/20 hover:text-blue-300 bg-black/80 backdrop-blur-md shadow-lg h-10 w-10 p-0 border border-white/20 hover:border-white/40 transition-all"
                >
                    <X className="w-6 h-6" />
                </Button>
            </div>

            {/* Error Message Display */}
            {gyroErrorMessage && (
                <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-red-600/90 text-white text-sm px-4 py-2 rounded-lg shadow-lg z-40 transition-opacity duration-300 max-w-xs text-center border border-red-400">
                    {gyroErrorMessage}
                </div>
            )}

            {/* Bottom Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3 bg-black/80 backdrop-blur-md p-4 rounded-lg z-50 shadow-lg max-w-fit mx-auto border border-white/20">
                <Button
                    onClick={handleZoomOut}
                    className="text-white hover:bg-white/20 hover:text-blue-300 bg-black/60 backdrop-blur-sm h-12 w-12 p-0 border border-white/30" 
                    title="Zoom Out"
                    disabled={isLoading} 
                >
                    <Minus className="w-6 h-6" />
                </Button>

                <Button
                    onClick={handleReset}
                    className="text-white hover:bg-white/20 hover:text-blue-300 bg-black/60 backdrop-blur-sm h-12 w-12 p-0 border border-white/30"
                    title="Reset View"
                    disabled={isLoading} 
                >
                    <RotateCcw className="w-6 h-6" />
                </Button>

                <Button
                    onClick={handleZoomIn}
                    className="text-white hover:bg-white/20 hover:text-blue-300 bg-black/60 backdrop-blur-sm h-12 w-12 p-0 border border-white/30"
                    title="Zoom In"
                    disabled={isLoading} 
                >
                    <Plus className="w-6 h-6" />
                </Button>

                <div className="w-px bg-white/40 my-1" />
                
                {/* Auto-Rotate Button */}
                <Button
                    onClick={toggleAutoRotate}
                    className={`${autoRotate ? "bg-blue-600 text-white border-blue-500" : "text-white hover:bg-white/20 hover:text-blue-300 bg-black/60 border-white/30"} h-12 w-12 p-0 border backdrop-blur-sm transition-all`}
                    title={autoRotate ? "Disable Auto Rotate" : "Enable Auto Rotate"}
                    disabled={isLoading || !pannellumRef.current} 
                >
                    {autoRotate ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </Button>

                {/* Gyroscope Button */}
                <Button
                    onClick={toggleGyro}
                    className={`${gyroEnabled ? "bg-green-600 text-white border-green-500" : (permissionState === 'denied' ? 'text-red-300 bg-red-600/30 border-red-500/50' : 'text-white hover:bg-white/20 hover:text-blue-300 bg-black/60 border-white/30')} h-12 w-12 p-0 border backdrop-blur-sm transition-all`}
                    title={gyroEnabled ? "Disable Gyro" : "Enable Gyro"}
                    disabled={isLoading || permissionState === 'denied'} 
                >
                    <Smartphone className="w-6 h-6" />
                </Button>
            </div>

            {/* Help Modal */}
            {showHelp && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto border border-gray-200 shadow-2xl">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">360° Viewer Controls</h3>
                            <button
                                onClick={() => setShowHelp(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="space-y-4 text-sm text-gray-700">
                            <div>
                                <h4 className="font-semibold mb-2">Button Controls</h4>
                                <ul className="space-y-2 ml-4">
                                    <li className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-black/80 rounded border flex items-center justify-center">
                                            <Minus className="w-4 h-4 text-white" />
                                        </div>
                                        <span><strong>Minus (-):</strong> Zoom out</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-black/80 rounded border flex items-center justify-center">
                                            <Plus className="w-4 h-4 text-white" />
                                        </div>
                                        <span><strong>Plus (+):</strong> Zoom in</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-black/80 rounded border flex items-center justify-center">
                                            <RotateCcw className="w-4 h-4 text-white" />
                                        </div>
                                        <span><strong>Reset:</strong> Return to starting view</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-black/80 rounded border flex items-center justify-center">
                                            <Play className="w-4 h-4 text-white" />
                                            <Pause className="w-4 h-4 text-white" />
                                        </div>
                                        <span><strong>Play/Pause:</strong> Toggle auto-rotate</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-black/80 rounded border flex items-center justify-center">
                                            <Smartphone className="w-4 h-4 text-white" />
                                        </div>
                                        <span><strong>Phone:</strong> Toggle gyroscope</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => setShowHelp(false)}
                                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                            >
                                Got it!
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}