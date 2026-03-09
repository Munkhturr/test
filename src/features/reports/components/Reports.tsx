import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/shared/contexts/LanguageContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/ui/card";
import { FileText, Shield, Loader2, Download } from "lucide-react";
import {
  getDownloadableFiles,
  getFileUrl,
  type DownloadableFile,
} from "@/features/reports/services/downloadableFiles";

export function Reports() {
  const { t, locale } = useLanguage();
  const [reports, setReports] = useState<DownloadableFile[]>([]);
  const [documents, setDocuments] = useState<DownloadableFile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFiles() {
      setLoading(true);
      try {
        // Fetch reports (financial reports)
        const reportsRes = await getDownloadableFiles({
          locale,
          category: "report",
        });
        if (reportsRes.data) {
          setReports(reportsRes.data);
        }

        // Fetch documents (governance, policies)
        const docsRes = await getDownloadableFiles({
          locale,
          category: "document",
        });
        if (docsRes.data) {
          setDocuments(docsRes.data);
        }
      } catch (error) {
        console.error("Failed to fetch files:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchFiles();
  }, [locale]);

  const handleDownload = (file: DownloadableFile) => {
    window.open(getFileUrl(file), "_blank");
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return "";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  return (
    <div className="container mx-auto px-4 py-12 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <h1 className="text-primary mb-4">{t("reports_title")}</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {t("reports_disclosure")}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow border-t-4 border-t-primary">
            <CardHeader>
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4 text-primary">
                <FileText size={24} />
              </div>
              <CardTitle className="text-2xl text-primary">
                {t("reports_financial")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  </div>
                ) : reports.length > 0 ? (
                  reports.map((report) => (
                    <div
                      key={report.id}
                      onClick={() => handleDownload(report)}
                      className="flex items-center justify-between p-4 bg-secondary/5 rounded-lg group cursor-pointer hover:bg-secondary/10 transition-colors"
                    >
                      <div>
                        <span className="font-medium">{report.title}</span>
                        <p className="text-sm text-muted-foreground">
                          {report.file?.ext?.toUpperCase().replace(".", "")} •{" "}
                          {formatFileSize(report.file?.size)}
                        </p>
                      </div>
                      <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    {t("no_data") || "Мэдээлэл байхгүй"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow border-t-4 border-t-secondary">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 text-secondary">
                <Shield size={24} />
              </div>
              <CardTitle className="text-[16px] text-primary">
                {t("reports_governance")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-secondary" />
                  </div>
                ) : documents.length > 0 ? (
                  documents.map((doc) => (
                    <div
                      key={doc.id}
                      onClick={() => handleDownload(doc)}
                      className="p-4 bg-secondary/5 rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium mb-1">{doc.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {doc.file?.ext?.toUpperCase().replace(".", "")} •{" "}
                            {formatFileSize(doc.file?.size)}
                          </p>
                        </div>
                        <Download className="w-5 h-5 text-muted-foreground group-hover:text-secondary transition-colors" />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    {t("no_data") || "Мэдээлэл байхгүй"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
