import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Link,
  Preview,
} from "@react-email/components";
import * as React from "react";

interface VerificationEmailProps {
  confirmLink: string;
}

export default function VerificationEmail({ confirmLink }: VerificationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Confirm your email address</Preview>
      <Body style={main}>
        <Container style={container}>
          <Text style={heading}>Verify your email address</Text>
          <Text style={text}>
            Please click the link below to verify your email address. This link will expire in 15 minutes.
          </Text>
          <Link href={confirmLink} style={button}>
            Verify Email
          </Link>
          <Text style={text}>
            If you didn&apos;t request this, you can safely ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#ffffff",
  fontFamily: "Inter, system-ui, sans-serif",
};

const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  width: "580px",
};

const heading = {
  fontSize: "24px",
  lineHeight: "1.3",
  fontWeight: "700",
  color: "#0f172a",
};

const text = {
  fontSize: "14px",
  lineHeight: "24px",
  color: "#64748b",
};

const button = {
  backgroundColor: "#3b82f6",
  borderRadius: "5px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  marginBottom: "20px",
};
