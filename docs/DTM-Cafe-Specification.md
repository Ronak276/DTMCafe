# DTM Cafe Mobile App Prototype Specification

This prototype demonstrates how customers find a service, book a consultation, and review active project work. It also demonstrates coffee shopping and how DTM staff process enquiries. All data and transactions are simulated in the browser.

## Navigation and roles

- Guests can use onboarding, browse services, request a consultation or quote, and visit the shop.
- The demo customer account contains projects, a sample proposal, saved appointments, and order history.
- The demo staff account opens Leads, Calendar, Projects, and Account. Real permission enforcement is a production requirement.
- Main tabs use a floating bar. Guided tasks use a focused header and footer. The desktop preview uses a phone frame with decorative side buttons and internal scrolling. Mobile uses the full viewport.

## First run

Splash shows the DTM Cafe logo on white before routing visitors to three separate introductions for service discovery, project tracking, and the shop. Next and Previous change steps. Skip or Get started opens Home. Account can replay the introduction.

## Service discovery and conversion

- Home links to consultation booking, guided recommendations, current projects, and featured services. Services lists business strategy, web and marketing, photography and media, and security training. Service cards, detail pages, and recommendations use website artwork. Service details list related offerings and link to an illustrative portfolio entry.
- Recommendation asks for goal, business stage, challenge, and timing on four separate screens. The goal selects the recommended service. Result opens booking with that service preselected.
- Booking collects service, preferred date, time, name, and email. Review shows the captured values. Confirmation saves the appointment, creates a lead, and links to Account. Staff Calendar and Leads reflect the booking.
- The time picker is a bottom sheet. A callback branch collects a preferred time period, name, and phone and appears in the lead inbox.
- Account lists appointments with reschedule and cancel actions. Reschedule confirms the new date and time before replacing the original schedule.
- Quote request collects service, project overview, a category-specific detail, budget, target date, name, and email. Submission creates a lead with the brief.

## Client project and proposals

- My Projects lists Studio Bloom website and a brand photography proposal. A sample empty state is available at `#/projects/empty`.
- Project overview links to the current milestone and final deliverables. Work preview shows the sample homepage concept. The customer can approve it or provide required revision notes. Confirmation updates the staff and customer views. Approval unlocks a sample file.
- Proposal shows sample scope, total, and deposit. Following acceptance, the payment screen supports a successful and declined demo card. Failure displays retry guidance, and success updates the proposal and provides a receipt.

## Shop

The catalog includes nine products across Coffee, Wellness, and Accessories, with official storefront photos, descriptions, and category filters. Prices are a static demo snapshot. Product details link to cart, where visitors can adjust quantities. Checkout collects name, address, city, and ZIP, then shows line items and totals. The payment screen supports a declined outcome and retry. Successful checkout clears the cart and adds an itemized demo order to history.

## Staff workflow

- Lead inbox includes a sample enquiry and new customer submissions. Lead detail shows contact and project context. Staff can assign a follow-up date and prepare a demo quote.
- Quote preparation captures project name, quote total, and deposit. Sending updates the lead and customer proposal.
- Calendar lists appointments created in the customer view.
- Staff Projects shows milestone and proposal status. Staff can edit the active milestone, request approval, and read revision notes from the customer.

## Interaction and acceptance checks

1. Complete onboarding, refresh any route, and verify the logo splash opens before onboarding. Replay onboarding from Account.
2. Verify each guided task advances one route at a time and retains entered values when returning to a previous step. Required text fields and unselected options block continuation.
3. Book a consultation and confirm that the service, date, time, and contact carry into review. Check that the appointment appears in Account and the staff calendar.
4. Request a callback and a quote and confirm that each appears in the lead inbox. Send a quote in staff mode and check the customer proposal.
5. Test a declined payment followed by a successful retry. Verify the deposit receipt or order history updates as appropriate.
6. Request a revision on a project and verify the feedback in staff view. Approve the project and verify the file download appears in Deliverables.
7. Verify the floating tab bar, desktop phone frame, mobile safe areas, keyboard focus, scroll restoration, and reduced-motion preferences.

Sheets slide up to enter and down to dismiss. Home, onboarding after splash, and the entry to guided flows slide up from the bottom of the viewport over 500 ms. Other forward screens use a shorter slide. Previous screens enter from above. Tabs use a shorter rise. Tabs and confirmations use short, subtle animations. Browser local storage retains demo records. Clear the site’s storage to reset the prototype.

## Follow-on scope

Service bundles, referral rewards, order reminders, quick reorder, subscriptions, and community events are candidates for expansion. Production work would also require verified CRM and Shopify architecture, real accounts and role permissions, secure payments, and approved product photography.

## References

- [DTM Cafe public website](https://www.dtmcafe.com/)
- [Consultation booking](https://www.dtmcafe.com/schedule-a-call-2772-2330-8088-9647-7457-4905-9615-5665)
- [DTM Cafe store](https://legacimarket.com/)
- [CNote2Success](https://cnote2success.com/)
- The two user-provided Ronas IT shots inform editorial styling and floating navigation. Studio, project, and shop editorial imagery was generated for this prototype.

