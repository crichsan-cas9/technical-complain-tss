# TCMS Update — Customer / Instrument / Serial Number relationship

## What's changed
- Removed VLD2 from the complaint form, edit form, detail panel, and new complaint payload.
- Customer Site is the parent selection.
- Instrument / Product options are derived from active Serial_Numbers records whose `siteId` matches the selected Customer `id`.
- Serial Number options are filtered by both selected `siteId` and `instrumentId`.
- Changing Customer Site resets Instrument and Serial Number.
- Changing Instrument resets Serial Number.
- Complaint save requires a Customer Site, Instrument, and Serial Number.
- Serial Number Master now uses a Customer Site dropdown instead of free-text `siteId`.
- Serial Number Master import validates both `instrumentId` and `siteId` against existing master records.
- Serial Number Master table displays customer and instrument names instead of raw IDs.

## Required data entry order
1. Add Customer records in Customer Master.
2. Add Instrument records in Instrument Master.
3. Add Serial Number records in Serial Number Master, selecting both Instrument and Customer Site.
4. Create a complaint. Choose Customer Site, then Instrument / Product, then Serial Number.

## CSV import for Serial Number Master
Use columns:
`instrumentId,serialNumber,siteId,status,notes`

`instrumentId` must be the exact ID of an existing Instrument record.
`siteId` must be the exact ID of an existing Customer record.
Use the dropdown in the manual form to avoid copying the wrong IDs. For bulk import, export the Instrument and Customer master lists first and use their IDs.

## Backend / deployment
No new sheet columns or Apps Script endpoint are required. Existing `Serial_Numbers` columns already include `instrumentId`, `serialNumber`, and `siteId`. Existing complaint columns retain `vld2` only for historical compatibility; the updated frontend no longer displays or sends it for new records.
Keep the current `src/config.ts` Apps Script URL. Build with `npm install` then `npm run build` before pushing to GitHub/Vercel.

## Demo mode (dummy data)

To preview the Customer Site → Instrument / Product → Serial Number flow without connecting Google Sheets, open the app with `?demo=1` appended to its URL, for example:

`http://localhost:5173/?demo=1`

Demo mode loads sample sites RS A, RS B, and RS C with sample instruments and serial numbers. It is read-only: saving a complaint is intentionally disabled so dummy records cannot be mistaken for production data. Remove `?demo=1` to use the configured Apps Script API.

The complaint form always uses a Customer Institution dropdown. Instrument choices are derived from active Serial Number Master rows matching the selected `siteId`; SN choices then match both `siteId` and `instrumentId`. Changing the site clears the instrument and SN; changing the instrument clears the SN.
