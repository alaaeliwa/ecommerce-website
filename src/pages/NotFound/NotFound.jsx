import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { AlertCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound-container">
      <Card className="notfound-card">
        <CardContent className="notfound-card-content">
          <div className="notfound-header">
            <AlertCircle className="notfound-icon" />
            <h1 className="notfound-title">404 Page Not Found</h1>
          </div>

          <p className="notfound-text">
            Your visited page not found. You may go home page.
          </p>
          
        </CardContent>
      </Card>
    </div>
  );
}
