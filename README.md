![Military Retirement Planner: a free, independent workspace for service members heading toward retirement or separation](social-preview.png)

# Military Retirement Planner

A free planner for service members heading toward Fleet Reserve, retirement or separation. It estimates your retired pay
and VA compensation, tracks your VA claims, and lays out what to do and when.

**[Open the planner in your browser](https://jmbaski.github.io/military-retirement-planner/app/)**, or download it and run
it offline from a folder on your computer. There's no account, no install and no tracking, and what you
enter stays on your device.

> **Not an official product.** This is a personal project. It isn't affiliated with or endorsed by the Department of
> Defense, any military service, or the Department of Veterans Affairs. Every figure is an estimate. Confirm anything you
> rely on with DFAS, the VA, the IRS or a qualified counselor.

## Get started

### On a phone, or without downloading

1. Open **https://jmbaski.github.io/military-retirement-planner/app/**. This version needs an internet connection to load.
2. On an iPhone, add it to your Home Screen **before you enter anything** (**Share → Add to Home Screen**), then always
   open it from that icon. Safari can erase a site's saved data if you don't visit it for a while.

Each browser and device keeps its own plan. To move yours, download a backup on one and restore it on the other.

### On a computer, offline

1. On this page, select **Code → Download ZIP**.
2. **Extract the ZIP** (on Windows, right-click it and choose **Extract All**). The app won't work from inside the ZIP.
3. Open the `app` folder and double-click `index.html`. Use **Google Chrome** or **Microsoft Edge** on a computer.
4. Answer three short screens: your service, your dates and your household.

Have your pay grade, Active Duty Start Date (ADSD) and retirement or separation date handy. The
[getting started guide](GETTING-STARTED.md) walks through the rest.

## What's in it

| Page | What it does |
|---|---|
| **Home** | Countdown, next steps and your projected monthly income |
| **Timeline** | Transition steps for every branch, plus Navy-specific steps |
| **Ceremony** | Official party, roles, retiree information and a task timeline. Appears once you save a ceremony date |
| **VA claims** | Conditions, evidence, and a readiness check showing what each claim still needs |
| **Money** | Retired pay, VA compensation, taxes, and how it all compares with your pay today |
| **Resources** | Official links, plus your own contacts that you can share with others |
| **Plan Setup** | Your details, backups and restores |

## Your data

- **It stays in your browser**, on that device. Nothing is sent to a server.
- **Back it up.** Clearing your browser data erases your plan. Use **Plan Setup → Data & Backup → Download backup**.
- **Keep backups private.** They aren't encrypted, and can include income, medical and family details.

## Shared resources

[`resources/retirement-planner-resources.json`](resources/retirement-planner-resources.json) is a starter set of contacts
and benefits for transitioning service members. To add it, open **Resources → Share → Import resources…**, choose the
file, and keep **Add to my resources** selected.

Some entries are local to the Florida Gulf Coast, and offers can change, so check with the organization first.

## How the numbers work

- **Retired pay:** your 36-month basic pay average × 2.5% (High-3) or 2.0% (BRS) for each year of service.
- **VA compensation:** your combined rating, including the bilateral factor, with VA's rates for your household.
- **Pay tables:** basic pay for 2024 to 2026, and BAH and VA rates for 2026 and 2027. The 2027 basic pay table is a
  projection, and BAS uses 2026 rates.

### Known limits

- The 36-month average assumes you held your current pay grade the whole time. If you were promoted in that window, enter
  your own average in Plan Setup.
- VA estimates leave out Special Monthly Compensation, TDIU, spouse Aid and Attendance, and helpless-child rates.
- Taxes are estimates. State income tax is worked out only for the nine states without one. For any other state, totals
  leave it out and say so.
- Separation pay isn't included.
- Only the Navy has its own timeline steps so far. Coast Guard support is a preview.

The full details are on the app's **About** page.

## Found a problem?

[Open an issue](https://github.com/jmbaski/military-retirement-planner/issues), especially if a number looks wrong or a policy has changed. Issues are
public, so **don't include** names, Social Security or DoD ID numbers, medical details, or a backup file.

## Credits

Built by a Sailor who wished it had existed when starting the retirement process. AI wrote most of the JavaScript; I
reviewed, tested and integrated it, and designed the layout and styling myself.

Fonts and other third-party work are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
