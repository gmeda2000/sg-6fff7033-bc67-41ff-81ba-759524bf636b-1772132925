
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Info } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AIRBNB_URLS = {
  it: "https://www.airbnb.it/rooms/23968154",
  en: "https://www.airbnb.com/rooms/23968154"
};

export function BookingCard() {
  const { language, t } = useLanguage();
  const AIRBNB_URL = AIRBNB_URLS[language];

  return (
    <Card className="sticky top-24 shadow-2xl border-0">
      <CardHeader className="bg-gradient-to-br from-amber-50 to-slate-50 border-b">
        <CardTitle className="text-2xl font-bold text-slate-900 text-center">
          {t("booking.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8 space-y-6 text-center">
        <div className="space-y-3">
          <p className="text-lg text-slate-700 leading-relaxed">
            {t("booking.description")}
          </p>
        </div>

        <Button 
          className="w-full bg-amber-700 hover:bg-amber-800 text-white text-lg py-6"
          onClick={() => window.open(AIRBNB_URL, "_blank")}
        >
          <Calendar className="mr-2 w-5 h-5" />
          {t("booking.checkAvailability")}
          <ExternalLink className="ml-2 w-5 h-5" />
        </Button>

        <Button 
          variant="outline"
          className="w-full border-2 border-amber-700 text-amber-700 hover:bg-amber-50 text-lg py-6"
          onClick={() => window.open(AIRBNB_URL, "_blank")}
        >
          <Info className="mr-2 w-5 h-5" />
          {t("booking.moreInfo")}
          <ExternalLink className="ml-2 w-5 h-5" />
        </Button>

        <p className="text-xs text-slate-500 pt-4 border-t">
          {t("booking.trust")}
        </p>
      </CardContent>
    </Card>
  );
}
