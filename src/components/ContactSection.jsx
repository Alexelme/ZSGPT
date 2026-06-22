import React from "react";
import SectionHeader from "./SectionHeader.jsx";

function QrSlot({ label, path }) {
  return (
    <div className="qr-slot">
      <img
        src={path}
        alt={`${label}二维码`}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <div className="qr-slot__placeholder">
        <span>{label}</span>
        <small>QR CODE</small>
      </div>
    </div>
  );
}

export default function ContactSection({ contact }) {
  return (
    <section className="contact" id="contact">
      <div className="container contact__inner">
        <SectionHeader
          line-height="3"
          eyebrow="Contact"
          title="专属定制设计方案，让您的品牌脱颖而出"
          description="品牌视觉、商业图像、广告设计、餐饮与电商项目等均可沟通定制。"
        />
        <div className="contact__grid">
          <div className="contact__panel contact__panel--main">
            <span className="contact__company">{contact.englishName}</span>
            <h3>{contact.company}</h3>
            <div className="contact__roles">
              {contact.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>
            <dl className="contact__list">
              <div>
                <dt>WhatsApp</dt>
                <dd>{contact.whatsapp}</dd>
              </div>
              <div>
                <dt>WeChat</dt>
                <dd>{contact.wechat}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{contact.email}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{contact.location}</dd>
              </div>
            </dl>
          </div>
          <div className="contact__panel">
            <h3>扫码沟通</h3>
            <div className="contact__qr-grid">
              <QrSlot label="WhatsApp" path={contact.qr.whatsapp} />
              <QrSlot label="WeChat" path={contact.qr.wechat} />
            </div>
          </div>
          <div className="contact__panel contact__panel--social">
            <h3>社交账号</h3>
            <div className="social-links">
              {contact.socialLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
