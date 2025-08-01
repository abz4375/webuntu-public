"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function Settings() {
  const [theme, setTheme] = useState("dark");
  const [accentColor, setAccentColor] = useState("orange-500");

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-8">
      <h3 className="text-heading-s font-medium text-ink-900 dark:text-white mb-4">{title}</h3>
      <div className="space-y-4">{children}</div>
    </div>
  );

  const AccentColorSelector = () => (
    <RadioGroup value={accentColor} onValueChange={setAccentColor} className="flex flex-wrap gap-4">
      {[
        { name: "Orange", value: "orange-500", hex: "#E95420" },
        { name: "Blue", value: "blue-500", hex: "#0073B3" },
        { name: "Aubergine", value: "aubergine-500", hex: "#5E2750" },
        { name: "Green", value: "green-500", hex: "#1D8A4D" },
      ].map(({ name, value, hex }) => (
        <Label key={value} htmlFor={value} className="flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-warm-grey-100 dark:hover:bg-ink-800">
          <RadioGroupItem value={value} id={value} />
          <div style={{ backgroundColor: hex }} className="w-5 h-5 rounded-full border border-mid-grey-400 dark:border-ink-600"></div>
          <span className="text-body text-ink-900 dark:text-white">{name}</span>
        </Label>
      ))}
    </RadioGroup>
  );

  return (
    <div className="w-full h-full bg-white dark:bg-ink-900 text-ink-900 dark:text-white font-body p-6">
      <h2 className="text-title-m font-medium mb-6">Settings</h2>
      
      <Tabs defaultValue="appearance" className="w-full">
        <TabsList className="grid w-full grid-cols-4 gap-2 mb-6 p-1 bg-warm-grey-100 dark:bg-ink-800 rounded-lg">
          {["Appearance", "System", "About", "Accessibility"].map(tab => (
            <TabsTrigger key={tab} value={tab.toLowerCase()} className="text-body data-[state=active]:bg-white dark:data-[state=active]:bg-aubergine-500 data-[state=active]:text-ink-900 dark:data-[state=active]:text-white data-[state=inactive]:text-ink-900/70 dark:data-[state=inactive]:text-white/70 rounded-md">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="appearance">
          <Section title="Style">
            <RadioGroup value={theme} onValueChange={setTheme} className="flex gap-4">
              {["Light", "Dark"].map(t => (
                <Label key={t} htmlFor={t.toLowerCase()} className="flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-warm-grey-100 dark:hover:bg-ink-800">
                  <RadioGroupItem value={t.toLowerCase()} id={t.toLowerCase()} />
                  <span className="text-body">{t}</span>
                </Label>
              ))}
            </RadioGroup>
          </Section>
          <Section title="Accent Color">
            <AccentColorSelector />
          </Section>
        </TabsContent>
        
        <TabsContent value="system">
          <Section title="System Information">
            <div className="text-body space-y-2">
              <div className="flex justify-between"><span className="text-ink-900/70 dark:text-white/70">OS Name:</span> <span>WebUbuntu</span></div>
              <div className="flex justify-between"><span className="text-ink-900/70 dark:text-white/70">OS Version:</span> <span>24.04 LTS (Noble Numbat)</span></div>
              <div className="flex justify-between"><span className="text-ink-900/70 dark:text-white/70">Kernel:</span> <span>6.8.0-31-generic</span></div>
              <div className="flex justify-between"><span className="text-ink-900/70 dark:text-white/70">Session:</span> <span>Wayland</span></div>
            </div>
          </Section>
        </TabsContent>
        
        <TabsContent value="about">
           <Section title="About WebUbuntu">
            <p className="text-body">
              This is a web-based simulation of the Ubuntu 24.04 LTS desktop experience, crafted with Next.js, React, and Tailwind CSS.
            </p>
            <p className="text-caption text-ink-900/70 dark:text-white/70">Version 1.0.0. Not affiliated with Canonical Ltd.</p>
          </Section>
        </TabsContent>

        <TabsContent value="accessibility">
          <Section title="Reduce Motion">
             <Label htmlFor="reduce-motion" className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="reduce-motion" className="form-checkbox h-5 w-5 text-orange-500 rounded focus:ring-orange-500" />
                <span className="text-body">Enable to reduce animations and other motion effects.</span>
              </Label>
          </Section>
        </TabsContent>
      </Tabs>
    </div>
  );
}
