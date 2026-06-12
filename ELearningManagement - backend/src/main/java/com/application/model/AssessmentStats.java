package com.application.model;

public class AssessmentStats {
    private int totalTestsTaken;
    private int testsPassed;
    private int certificatesEarned;
    private double averagePercentage;

    public AssessmentStats() {}

    public AssessmentStats(int totalTestsTaken, int testsPassed, int certificatesEarned, double averagePercentage) {
        this.totalTestsTaken = totalTestsTaken;
        this.testsPassed = testsPassed;
        this.certificatesEarned = certificatesEarned;
        this.averagePercentage = averagePercentage;
    }

    public int getTotalTestsTaken() {
        return totalTestsTaken;
    }

    public void setTotalTestsTaken(int totalTestsTaken) {
        this.totalTestsTaken = totalTestsTaken;
    }

    public int getTestsPassed() {
        return testsPassed;
    }

    public void setTestsPassed(int testsPassed) {
        this.testsPassed = testsPassed;
    }

    public int getCertificatesEarned() {
        return certificatesEarned;
    }

    public void setCertificatesEarned(int certificatesEarned) {
        this.certificatesEarned = certificatesEarned;
    }

    public double getAveragePercentage() {
        return averagePercentage;
    }

    public void setAveragePercentage(double averagePercentage) {
        this.averagePercentage = averagePercentage;
    }
}
