# Sleeba Orthodox Church Hall Website

A responsive, single-page static website built with semantic HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a browser, or serve the folder with any static web server.

## Before publishing — required verification
1. Replace the illustrative stock photography with genuine photographs of Sleeba Orthodox Church Hall. The current gallery explicitly labels its imagery as illustrative.
2. In `script.js`, set `VENUE_CONFIG.whatsappNumber`, `phoneNumber` and `emailAddress` to verified official contact details. The form will not pretend to send an enquiry until the WhatsApp number is configured.
3. Confirm the Google Maps pin, exact entrance and nearby landmarks.
4. Verify which spaces and facilities actually exist. All unknown capacities, dimensions and amenities are marked for confirmation; do not publish them as facts without venue approval.
5. Add genuine, permission-approved customer reviews if desired. No fabricated testimonials are included.
6. Set the final canonical URL and social-sharing image in the HTML head once the domain and approved photography are available.

## Design and interactions
- Burgundy, champagne gold and ivory Travancore-inspired palette.
- Responsive sticky navigation and mobile menu.
- Hero photography with subtle zoom, section reveal, event cards.
- Venue spaces and specification matrix.
- Facility grid with verification labels.
- Event showcase and filterable gallery with keyboard-operable lightbox.
- Enquiry form prepares a WhatsApp message; it does not submit without user review.
- Google Maps embed and directions link.
- EventVenue JSON-LD with grounded name and address only.

## Photography note
The homepage hero, main auditorium card and selected gallery tiles now use the two venue photographs supplied by the owner, stored locally in `assets/`. Other editorial images remain illustrative stock photography and should be replaced with approved venue photographs before launch.


## Adding venue videos
Recommended: export a compressed MP4 (H.264 video + AAC audio), ideally 1080p, and keep the file size modest. Use a poster image and `preload="none"` so the browser does not download the video until the visitor chooses to play it. For larger videos or many visitors, host on YouTube/Vimeo or a video CDN and embed it rather than serving a large MP4 from basic shared hosting. Avoid autoplay with sound.


## Confirmed venue features supplied by the owner
The Facilities section now lists the supplied Centenary Convention Centre features: air-conditioned hall and balcony; spacious parking; pillarless hall with seating for 1,100; event suitability for weddings, seminars, exhibitions and programmes; spacious stage and lobby; generator support; 24-hour CCTV surveillance; modern kitchen; and separate air-conditioned bride and groom green rooms.
