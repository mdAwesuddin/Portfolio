import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import pdf from "../../Assets/Awesuddin_Mohammed_Resume.pdf";
import { Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function usePageWidth() {
  const calc = () => Math.min(900, window.innerWidth - (window.innerWidth < 600 ? 40 : 96));
  const [w, setW] = useState(calc);
  useEffect(() => {
    const onResize = () => setW(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return w;
}

function ResumeNew() {
  const width = usePageWidth();
  const [numPages, setNumPages] = useState(null);

  return (
    <div className="resume-page">
      <section className="page-hero">
        <div className="container section-head-row">
          <div>
            <Eyebrow>Curriculum vitae</Eyebrow>
            <h1 className="page-title">
              <SplitText text="My" play delay={0.4} />{" "}
              <span className="accent-serif">
                <SplitText text="résumé." play delay={0.5} />
              </span>
            </h1>
          </div>
          <Reveal className="resume-actions" delay={0.7}>
            <Magnetic>
              <a className="btn btn-primary" href={pdf} download="Awesuddin_Mohammed_Resume.pdf">
                <span className="btn-label">Download CV</span>
                <span className="btn-icon">
                  <FiDownload />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={pdf} target="_blank" rel="noreferrer">
                <span className="btn-label">Open</span> <FiExternalLink />
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container resume-doc">
          <Document
            file={pdf}
            onLoadSuccess={({ numPages: n }) => setNumPages(n)}
            loading={<div className="resume-skeleton" style={{ width, height: width * 1.3 }} />}
            className="resume-pages"
          >
            {Array.from({ length: numPages || 0 }, (_, index) => (
              <motion.div
                key={`page_${index + 1}`}
                className="resume-sheet"
                initial={{ opacity: 0, y: 60, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 1, ease }}
              >
                <Page pageNumber={index + 1} width={width} renderTextLayer={false} />
              </motion.div>
            ))}
          </Document>
        </div>
      </section>
    </div>
  );
}

export default ResumeNew;
