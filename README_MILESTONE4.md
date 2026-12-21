# TCMS Milestone 4 — Master Data Management

This revision extends the existing Milestone 3 project. It does not create a new spreadsheet or change the existing sheet headers.

## Features
- Instrument Master: create, edit, search, export, import CSV/XLSX.
- Serial Number Master: create, edit, search, export, import CSV/XLSX; serial numbers are linked to an Instrument ID.
- Customer Master: institution, city, address, PIC name/contact, status and notes.
- Category Master: category name/code, description and status.
- Import preview, required-field validation, duplicate checks, and confirmation before import.
- Master data CRUD is connected to the existing Apps Script `list`, `create`, `update`, `delete` actions. A `bulkCreate` action is added for import.
- The Complaint form category dropdown now reads active Categories records from Google Sheets, falling back to the built-in list only if the master list is empty.

## Important deployment steps
1. Back up the current GitHub repository and Google Apps Script project.
2. Replace the project files with this folder's contents. Preserve the existing production URL in `src/config.ts` (do not replace it with the placeholder from this package).
3. In Apps Script, merge/deploy the updated `backend/Code.gs` as a **new version** of the existing Web App deployment. Keep the same spreadsheet binding/ID configuration.
4. Run `npm install` and `npm run build` locally or let Vercel install dependencies. `xlsx` is now a production dependency for Excel import.
5. Push to GitHub and verify the Vercel deployment.

## Import templates
Each master page has a downloadable CSV template. Excel `.xlsx` and `.xls` files are also accepted; the first worksheet is read. For Serial Number imports, `instrumentId` must match an existing Instrument record ID. The application shows the instrument ID in the instrument dropdown to make this possible.

## API additions
- `bulkCreate` action: `{ action: 'bulkCreate', entity: 'instruments|serial_numbers|customers|categories', records: [...] }`
- Frontend sends batches of two records per JSONP request to keep request URLs small.

## Notes
- The shared-access model is unchanged. `performedBy` is logged as `Shared User`; it is not an individually authenticated identity.
- Inactive master records remain stored but are excluded from complaint dropdowns where the existing complaint loader filters inactive records.
- Deleting an instrument/customer/category/serial record follows the existing backend behavior: soft delete where the sheet has `isDeleted`, otherwise permanent row deletion. The master sheets for these entities do not all have `isDeleted` columns in the existing schema.
