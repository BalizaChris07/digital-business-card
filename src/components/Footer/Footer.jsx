import "./Footer.css";

export default function Footer() {
  return (
    <div className="footer">
      <p>
        &copy; {new Date().getFullYear()} Christian Baliza. All rights reserved.
      </p>
    </div>
  );
}
