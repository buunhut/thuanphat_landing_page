import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  Building2,
  Camera,
  ChevronRight,
  Code2,
  Globe2,
  Headphones,
  Laptop,
  Mail,
  MapPin,
  Menu,
  MonitorCog,
  Network,
  Phone,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
import "./App.scss";

const services = [
  {
    icon: Laptop,
    title: "Thiết bị công nghệ",
    text: "Máy tính, linh kiện và thiết bị văn phòng chính hãng.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Camera,
    title: "Camera & Giám sát",
    text: "Giải pháp an ninh trọn gói cho nhà và doanh nghiệp.",
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Network,
    title: "Mạng & hạ tầng",
    text: "Thiết kế, lắp đặt và tối ưu hệ thống mạng ổn định.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Code2,
    title: "Phần mềm & Website",
    text: "Website chuẩn SEO và phần mềm theo quy trình riêng.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Sun,
    title: "Năng lượng mặt trời",
    text: "Tư vấn và lắp đặt hệ thống điện mặt trời cho hộ gia đình và doanh nghiệp.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85",
  },
];

const products = [
  {
    icon: MonitorCog,
    title: "Máy tính",
    image:
      "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=700&q=85",
  },
  {
    icon: Globe2,
    title: "Thiết bị mạng",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=85",
  },
  {
    icon: Camera,
    title: "Camera CCTV",
    image:
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=85",
  },
  {
    icon: Printer,
    title: "Thiết bị văn phòng",
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=85",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState({ type: "", text: "" });
  const [isSending, setIsSending] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const updateForm = (field, value) => {
    let nextValue = value;

    if (field === "name") {
      nextValue = value.replace(/[0-9]/g, "").replace(/[^a-zA-ZÀ-ỹ\s]/g, "");
    }

    if (field === "phone") {
      nextValue = value.replace(/[^0-9+]/g, "").replace(/(?!^)\+/g, "");
    }

    setFormData((current) => ({ ...current, [field]: nextValue }));
  };

  const submitContact = async (event) => {
    event.preventDefault();
    setFormStatus({ type: "", text: "" });

    const phoneDigits = formData.phone.replace(/[^0-9]/g, "");
    if (formData.name.trim().length < 2) {
      setFormStatus({ type: "error", text: "Vui lòng nhập họ và tên hợp lệ." });
      return;
    }
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      setFormStatus({
        type: "error",
        text: "Số điện thoại phải có từ 9 đến 11 chữ số.",
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus({
        type: "error",
        text: "Form đã sẵn sàng. Vui lòng cung cấp cấu hình EmailJS để kích hoạt gửi thư.",
      });
      return;
    }

    setIsSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          phone: formData.phone,
          reply_to: formData.email,
          service: formData.service,
          message: formData.message,
          to_email: "nhut.nta@gmail.com",
        },
        { publicKey },
      );

      setFormStatus({
        type: "success",
        text: "Đã gửi liên hệ thành công. Thuận Phát sẽ phản hồi sớm.",
      });
      setFormData({ name: "", phone: "", email: "", service: "", message: "" });
    } catch (error) {
      setFormStatus({
        type: "error",
        text: "Không thể gửi liên hệ. Vui lòng thử lại hoặc gọi trực tiếp.",
      });
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 200);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="site-shell">
      <header className="header">
        <button
          className="brand"
          onClick={() => scrollTo("top")}
          aria-label="Về trang đầu"
        >
          <span className="brand-mark">
            <Building2 size={22} />
          </span>
          <span>
            <strong>THUẬN PHÁT</strong>
            <small>TECHNOLOGY</small>
          </span>
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <button onClick={() => scrollTo("about")}>Giới thiệu</button>
          <button onClick={() => scrollTo("services")}>Giải pháp</button>
          <button onClick={() => scrollTo("products")}>Sản phẩm</button>
          <button onClick={() => scrollTo("contact")}>Liên hệ</button>
        </nav>
        <button className="header-contact" onClick={() => scrollTo("contact")}>
          Tư vấn ngay <ArrowRight size={16} />
        </button>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-content">
            <div className="eyebrow">
              <span /> Công nghệ vì tăng trưởng
            </div>
            <h1>
              Công nghệ đúng —<br />
              <em>Kinh doanh chắc.</em>
            </h1>
            <p>
              Từ thiết bị CNTT đến phần mềm quản trị, Thuận Phát đồng hành cùng
              doanh nghiệp bằng giải pháp thực tế, tối ưu và dễ vận hành.
            </p>
            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => scrollTo("services")}
              >
                Khám phá giải pháp <ArrowRight size={18} />
              </button>
              <button
                className="text-button"
                onClick={() => scrollTo("contact")}
              >
                Liên hệ chuyên gia <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=90"
              alt="Đội ngũ tư vấn công nghệ Thuận Phát"
            />
            <div className="experience-card">
              <strong>12+</strong>
              <span>
                Năm kinh nghiệm
                <br />
                đồng hành
              </span>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div>
            <strong>2014</strong>
            <span>Thành lập</span>
          </div>
          <div>
            <strong>5+</strong>
            <span>Lĩnh vực chuyên sâu</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Tư vấn phù hợp</span>
          </div>
          <div>
            <ShieldCheck size={28} />
            <span>Cam kết chất lượng</span>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=85"
              alt="Họp bàn giải pháp công nghệ"
            />
            <div className="image-label">
              <Headphones size={20} /> Hỗ trợ tận tâm
            </div>
          </div>
          <div className="about-copy">
            <div className="section-tag">Về chúng tôi</div>
            <h2>
              Giải pháp công nghệ,
              <br />
              gắn với mục tiêu thực tế.
            </h2>
            <p>
              Thuận Phát là đơn vị chuyên thương mại công nghệ và phát triển
              phần mềm. Chúng tôi lắng nghe quy trình vận hành của từng khách
              hàng để đề xuất thiết bị, hệ thống và ứng dụng vừa sức — vừa hiệu
              quả.
            </p>
            <div className="feature-list">
              <div>
                <ShoppingBag />
                <span>
                  <strong>Tư vấn & cung ứng</strong>
                  <small>Sản phẩm phù hợp nhu cầu</small>
                </span>
              </div>
              <div>
                <Code2 />
                <span>
                  <strong>Thiết kế & phát triển</strong>
                  <small>Website, ứng dụng và phần mềm</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <div>
              <div className="section-tag light">Giải pháp của chúng tôi</div>
              <h2>
                Xây dựng nền tảng
                <br />
                vững chắc cho vận hành.
              </h2>
            </div>
            <p>
              Đúng thiết bị, đúng hệ thống và đúng mục tiêu kinh doanh — tất cả
              được phối hợp trong một giải pháp trọn gói.
            </p>
          </div>
          <div className="service-grid">
            {services.map((item) => (
              <article className="service-card" key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="service-overlay">
                  <item.icon size={22} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading dark">
            <div>
              <div className="section-tag">Danh mục nổi bật</div>
              <h2>
                Thiết bị tin cậy,
                <br />
                chọn lọc kỹ càng.
              </h2>
            </div>
            <button
              className="outline-button"
              onClick={() => scrollTo("contact")}
            >
              Yêu cầu báo giá <ArrowRight size={17} />
            </button>
          </div>
          <div className="product-grid">
            {products.map((item) => (
              <article className="product-card" key={item.title}>
                <img src={item.image} alt={item.title} />
                <div>
                  <item.icon size={20} />
                  <span>{item.title}</span>
                  <ArrowRight size={18} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <div className="section-tag light">Kết nối với Thuận Phát</div>
            <h2>
              Bắt đầu một dự án
              <br />
              cùng chúng tôi.
            </h2>
            <p>
              Hãy chia sẻ nhu cầu. Đội ngũ của chúng tôi sẽ phản hồi và đề xuất
              hướng giải quyết phù hợp.
            </p>
            <div className="contact-details">
              <a href="tel:+84909240886">
                <Phone size={20} />
                <span>
                  <small>Điện thoại</small>
                  <strong>0909 240 886</strong>
                </span>
              </a>
              <a href="mailto:nhut.nta@gmail.com">
                <Mail size={20} />
                <span>
                  <small>Email</small>
                  <strong>nhut.nta@gmail.com</strong>
                </span>
              </a>
              <a
                href="https://maps.google.com/?q=115/26+Phan+Dang+Luu+Ho+Chi+Minh"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={20} />
                <span>
                  <small>Địa chỉ</small>
                  <strong>115/26 Phan Đăng Lưu, Cầu Kiệu, TP.HCM</strong>
                </span>
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row">
              <label>
                Họ và tên <span>*</span>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={(event) => updateForm("name", event.target.value)}
                  placeholder="Nguyễn Văn A"
                  autoComplete="name"
                />
              </label>
              <label>
                Số điện thoại <span>*</span>
                <input
                  required
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={(event) => updateForm("phone", event.target.value)}
                  placeholder="0909 240 886"
                  maxLength={12}
                  autoComplete="tel"
                />
              </label>
            </div>
            <label>
              Email
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={(event) => updateForm("email", event.target.value)}
                placeholder="email@congty.com"
                autoComplete="email"
              />
            </label>
            <label>
              Bạn quan tâm
              <select
                name="service"
                value={formData.service}
                onChange={(event) => updateForm("service", event.target.value)}
              >
                <option value="">Chọn lĩnh vực tư vấn</option>
                <option value="Thiết bị công nghệ">Thiết bị công nghệ</option>
                <option value="Camera & Giám sát">Camera & Giám sát</option>
                <option value="Mạng & hạ tầng">Mạng & hạ tầng</option>
                <option value="Website & phần mềm">Website & phần mềm</option>
                <option value="Năng lượng mặt trời">Năng lượng mặt trời</option>
                <option value="Giải pháp khác">Giải pháp khác</option>
              </select>
            </label>
            <label>
              Nhu cầu cần tư vấn <span>*</span>
              <textarea
                required
                name="message"
                rows="4"
                value={formData.message}
                onChange={(event) => updateForm("message", event.target.value)}
                placeholder="Mô tả ngắn gọn nhu cầu của bạn"
              />
            </label>
            {formStatus.text && (
              <div className={`form-status ${formStatus.type}`} role="status">
                {formStatus.text}
              </div>
            )}
            <button type="submit" disabled={isSending}>
              {isSending ? "Đang gửi..." : "Gửi yêu cầu"}{" "}
              <ArrowRight size={18} />
            </button>
          </form>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark">
            <Building2 size={22} />
          </span>
          <span>
            <strong>THUẬN PHÁT</strong>
            <small>TECHNOLOGY</small>
          </span>
        </div>
        <p>© 2014–2026 Thuận Phát Technology Trading Co., Ltd.</p>
      </footer>

      <button
        className={showBackToTop ? "back-to-top visible" : "back-to-top"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Lên đầu trang"
      >
        <ArrowRight size={20} />
      </button>
    </div>
  );
}

export default App;
