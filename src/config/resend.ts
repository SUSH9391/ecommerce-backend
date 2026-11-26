import {Resend} from "resend";
export const resend = new Resend(process.env.RESEND_API_KEY);
//this is a the setup file for resend what is resend a morden transational email service API for developers 
//similar to SendGrid, AWS SES or mailgun
/**in ecommerece backend we need to communicate with users through transational emails for security
 * and authentication flows 
 * 
 * 1. account verification - when a user registers they are sent an email with 24 - hour verification link
 * (sendVerificationEmail)
 * 2.Forgot Password: when a user clicks "forgot password", they receive a reset link with a secure token
 * (sendResetPasswordEmail)
 * 3.Security Notifications: where a user's password changes, an alert email is sent to notify them
 * (sendPasswordChangeEmail)
 */

/**
 * why we have created a seprate file resent.ts - this a singleton pattern
 * instead of instantiating new Resend(api key) evey single time we want to send an email,
 * we instantiate it once in the config folder and export the single instance
 * 
 * any utility who wants this service that needs to send an email just import this file 
 * import {resend} from "../config/resend.js"
 */