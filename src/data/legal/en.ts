// English translation of the Turkish original (tr.ts). If tr.ts changes, this file must be updated too.
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_PHONE, type LegalTexts } from './types';

const legalEn: LegalTexts = {
  note: 'This text is a translation of the Turkish original; in case of any discrepancy, the Turkish text shall prevail.',

  privacy: [
    { h: '1. Data Controller', p: ['This privacy policy is administered by CSC-TR Ecza Deposu and CSC-AZ Pharmaceutical Warehouse (hereinafter referred to as "CSC"). The protection of your personal data is our highest priority. This policy explains how your personal data is collected, used and protected when you visit our website and use our services.'] },
    { h: '2. Data Collected', p: ['The following personal data may be collected through our website:'], items: [
      'Contact details (first name, last name, email address, telephone number)',
      'Company/institution information',
      'IP address, browser type, operating system',
      'Website usage statistics and preferences',
      'Technical data collected through cookies',
    ] },
    { h: '3. Purposes of Data Use', p: ['Your personal data is used for the following purposes:'], items: [
      'Fulfilling your service requests',
      'Processing and tracking your orders',
      'Fulfilling legal obligations (Ministry of Health, GDP)',
      'Improving website performance',
      'Security and fraud prevention',
    ] },
    { h: '4. Data Retention Period', p: ['Your personal data is retained for at least 10 years in accordance with our legal obligations. Contact form data is retained for 2 years and cookie data for 1 year. Once the statutory periods have expired, your data is securely deleted or anonymised.'] },
    { h: '5. Data Security', p: ['To keep your data secure, we use industry-standard SSL encryption, firewalls and access control mechanisms. Regular security audits are carried out and our staff receive data protection training.'] },
    { h: '6. Your Rights', p: ['Under the KVKK and the GDPR, you have the following rights:'], items: [
      'Right of access to your data',
      'Right to rectification',
      'Right to erasure ("right to be forgotten")',
      'Right to restriction of processing',
      'Right to data portability',
      'Right to object',
    ] },
    { h: '7. Contact', p: ['For any questions or requests regarding our privacy policy, you may contact us:'], contact: ['mail', 'address'] },
  ],

  terms: [
    { h: '1. Acceptance', p: ['By using this website, you are deemed to have accepted the following terms and conditions of use. If you do not accept these terms, please do not use our website. CSC-TR and CSC-AZ (hereinafter referred to as "CSC") reserve the right to amend these terms without prior notice.'] },
    { h: '2. Scope of Services', p: ['Through pharmaceutical warehouses approved by the Ministry of Health, CSC provides pharmaceutical storage, logistics, cold chain management and digital supply platform services. All services are carried out in compliance with Good Distribution Practice (GDP) standards. The services are offered exclusively to authorised healthcare institutions and licensed pharmacies.'] },
    { h: '3. Healthcare Professional Confirmation', p: ['The pharmaceutical products section is intended solely for physicians, pharmacists, nurses and other authorised healthcare professionals. Access to this section requires you to declare that you are a healthcare professional. CSC reserves the right to verify the accuracy of this declaration.'] },
    { h: '4. Intellectual Property', p: ['All content on this website (including text, graphics, logos, icons, images, audio clips, digital downloads and software) is the property of CSC and is protected by the copyright laws of the Republic of Türkiye and international copyright laws. Unauthorised reproduction, distribution or modification of the content is strictly prohibited.'] },
    { h: '5. Limitation of Liability', p: ['CSC exercises reasonable care regarding the accuracy and timeliness of the information on the website. However, it does not guarantee that this information is complete or error-free. CSC cannot be held liable for any direct or indirect damages that may arise from the use of the website.'] },
    { h: '6. Prohibited Uses', p: ['When using our website, you may not engage in unlawful activities, distribute malicious software, act in a manner that disrupts our services or infringe the rights of others. Where such use is detected, the accounts concerned will be terminated immediately and legal proceedings will be initiated.'] },
    { h: '7. Links', p: ['Our website may contain links to third-party websites. We have no control over the content of these websites and are not responsible for their content. We recommend that you review the privacy policies and terms of use of any linked websites.'] },
    { h: '8. Governing Law', p: ['These terms of use are governed by and shall be construed in accordance with the laws of the Republic of Türkiye. Any dispute that may arise shall be subject to the jurisdiction of the courts of Istanbul.'] },
    { h: '9. Contact', contact: ['mail'] },
  ],

  cookie: [
    { h: '1. What Is a Cookie?', p: ['Cookies are small text files that are stored on your device through your browser when you visit our website. These files are used to ensure that our website functions properly, to improve the user experience and to analyse website traffic.'] },
    { h: '2. Types of Cookies We Use', boxes: [
      { h: 'Strictly Necessary Cookies', p: 'These cookies are required for the core functions of our website and cannot be disabled. They cover session management, security and language preferences.' },
      { h: 'Analytics Cookies', p: 'These are statistical cookies that help us understand how our website is used. They collect information such as the number of visitors, traffic sources and the most visited pages on an anonymous basis.' },
      { h: 'Preference Cookies', p: 'These are used to remember your language preferences, theme settings and other personalised choices.' },
    ] },
    { h: '3. Managing Cookies', p: ['You can choose to refuse cookies or to delete existing cookies through your browser settings. However, disabling certain cookies may cause some features of our website not to function properly. You can manage your cookie preferences in the settings section of your browser.'] },
    { h: '4. Third-Party Cookies', p: ['Our website may use trusted third-party services such as Google Analytics for analytics purposes. These services are subject to their own cookie policies.'] },
    { h: '5. Contact', contact: ['mail'] },
  ],

  kvkk: [
    { h: '1. Data Controller and Representative', p: ['In accordance with Law No. 6698 on the Protection of Personal Data ("KVKK"), your personal data is processed by CSC-TR Ecza Deposu, as the data controller, within the scope described below.'], facts: [
      ['Trade name', 'CSC-TR Ecza Deposu'],
      ['Address', LEGAL_ADDRESS],
      ['Telephone', LEGAL_PHONE],
      ['Email', LEGAL_EMAIL],
    ] },
    { h: '2. Purposes of Processing Personal Data', p: ['Your personal data is processed for the following purposes and on the following legal grounds:'], items: [
      'Receiving and evaluating your service requests (contractual relationship)',
      'Keeping records in compliance with Ministry of Health legislation (legal obligation)',
      'Traceability under GDP (Good Distribution Practice)',
      'Carrying out order and logistics processes',
      'Information security and prevention of unauthorised access',
    ] },
    { h: '3. Personal Data Processed', p: ['The following personal data relating to you may be processed:'], items: [
      'Identity data (first name, last name)',
      'Contact data (email, telephone)',
      'Professional data (healthcare professional declaration)',
      'Transaction data (order history)',
      'Online identifiers (IP address, cookie data)',
    ] },
    { h: '4. Data Transfers', p: ['Within the framework of our legal obligations, your personal data may be transferred to the Ministry of Health, customs authorities and competent legal authorities. It may also be transferred, on a limited basis and for the purpose of providing our services, to our logistics service providers and business partners. Your data is not transferred abroad.'] },
    { h: '5. Data Security', p: ['Pursuant to Article 12 of the KVKK, appropriate technical and administrative measures are taken to ensure the security of your personal data. Your data is protected by encryption, access control, firewalls and regular audit mechanisms.'] },
    { h: '6. Your Rights (KVKK Art. 11)', p: ['Under the KVKK, you have the following rights:'], items: [
      'To learn whether your personal data is being processed',
      'To request information about the processing if your personal data has been processed',
      'To learn the purpose of the processing and whether the data is used in accordance with that purpose',
      'To know the third parties to whom your data is transferred within the country or abroad',
      'To request rectification if your data has been processed incompletely or inaccurately',
      'To request erasure / destruction of your data under the conditions set out in Article 7 of the KVKK',
      'To request that the rectification, erasure or destruction be notified to the third parties to whom the data has been transferred',
      'To object to any outcome to your detriment arising from the analysis of the processed data exclusively by means of automated systems',
      'To claim compensation for damage if you suffer loss as a result of the unlawful processing of your data',
    ] },
    { h: '7. Method of Application', p: ['To exercise the rights set out above, you may contact us through the communication channels below. Your application will be answered within 30 days at the latest.'], contact: ['mail', 'phone', 'address'] },
  ],
};

export default legalEn;
