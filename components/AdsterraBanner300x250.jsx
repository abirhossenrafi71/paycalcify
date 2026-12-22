
"use client";

import { useEffect, useRef } from "react";

export default function AdsterraBanner300x250() {
  const adRef = useRef(null);

  useEffect(() => {
    if (!adRef.current) return;

    const container = adRef.current;

    // Prevent duplicate ad initialization
    if (container.dataset.loaded === "true") return;

    container.dataset.loaded = "true";

    window.atOptions = {
      key: "721a35400db8f89dc622f287cd07065d",
      format: "iframe",
      height: 250,
      width: 300,
      params: {},
    };

    const script = document.createElement("script");
    script.src =
      "https://bauval.org/22/721a35400db8f89dc622f287cd07065d";
    script.async = true;
    script.setAttribute("data-cfasync", "false");

    container.appendChild(script);

    return () => {
      container.dataset.loaded = "false";
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="w-full flex justify-center my-6 overflow-hidden">
      <div
        ref={adRef}
        className="w-[300px] h-[250px] flex items-center justify-center"
      />
    </div>
  );
}
