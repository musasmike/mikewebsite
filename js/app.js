// ***************************************************************************** //
//    TABLEAU DASHBOARDS
//    Each key is the id of the dashboard's container on its page.
//    width and height are the size the dashboard was designed at in Tableau.
// ***************************************************************************** //
const dashboards = {
    // Student Loans Summary
    viz1797699317324: {
        url: "https://public.tableau.com/views/StudentLoansSummary/LoanTypes",
        width: 1000, height: 800, mobileHeight: 2000
    },
    // Travel Time and Means to Work
    viz1797699115370: {
        url: "https://public.tableau.com/views/MeanstoWork/TravelTimeandMeanstoWork",
        width: 1100, height: 1500, mobileHeight: 2450
    },
    // Road Traffic Fatalities
    viz1722845856307: {
        url: "https://public.tableau.com/views/msba_project_dashboard/Demography",
        width: 1300, height: 850, mobileHeight: 1900
    },
    // Super Store Sales
    viz1730301023353: {
        url: "https://public.tableau.com/views/SuperStoreSalesDashboard_17303004967540/Overview",
        width: 1300, height: 800, mobileHeight: 2500
    },
    // Meteorite Landings
    viz1722846079734: {
        url: "https://public.tableau.com/views/Meteorite_Landings_Dashboard/MeteoriteLandingsAcrosstheWorld",
        width: 1300, height: 1100, mobileHeight: 1600
    },
    // Crime Analysis
    viz1730296755478: {
        url: "https://public.tableau.com/views/Crimes-CityofLosAngeles/Dashboard2",
        width: 1200, height: 850, mobileHeight: 2300
    },
    // Real Estate Sales
    viz1722845527889: {
        url: "https://public.tableau.com/views/RealEstateSalesDashboard_17228429219500/RealEstateSalesDashboard-SaleValue",
        width: 1100, height: 850, mobileHeight: 1500
    },
    // Electric Vehicle Population
    vizContainer: {
        url: "https://public.tableau.com/views/electic_vehicle_population/ElectricVehiclePopulationDashboard",
        width: 1300, height: 900, mobileHeight: 2000
    },
    // Plastic Pollution
    viz1700431546148: {
        url: "https://public.tableau.com/views/plastic_pollution/PlasticPollutionReport",
        width: 1300, height: 900, mobileHeight: 2000
    },
    // Border Crossing
    viz1703133969131: {
        url: "https://public.tableau.com/views/USBorderCrossingEntryDashboard/USBorderCrossingsReport",
        width: 1300, height: 850, mobileHeight: 2080
    },
};

const FRAME = 16;    // Space Tableau adds around a dashboard
const TOOLBAR = 45;  // Height of the Tableau toolbar

const container = document.querySelector(".dashboard");
const dashboard = dashboards[container.id];
const isMobile = window.matchMedia("(max-width: 800px)").matches;

const holder = document.createElement("div");
container.appendChild(holder);

// Phones use the dashboard's own phone layout. Larger screens show the full
// dashboard, scaled down when the page is narrower than the dashboard.
const width = isMobile ? container.clientWidth : dashboard.width + FRAME;
const height = isMobile ? dashboard.mobileHeight : dashboard.height + FRAME + TOOLBAR;

function fitDashboard() {
    const scale = isMobile ? 1 : Math.min(1, container.clientWidth / width);
    holder.style.width = width + "px";
    holder.style.margin = scale === 1 ? "0 auto" : "0";
    holder.style.transformOrigin = "top left";
    holder.style.transform = scale === 1 ? "none" : "scale(" + scale + ")";
    container.style.height = Math.floor(height * scale) + "px";
}

fitDashboard();
window.addEventListener("resize", fitDashboard);

new tableau.Viz(holder, dashboard.url, {
    width: width + "px",
    height: height + "px",
    hideTabs: true,
    onFirstInteractive: () => container.classList.add("loaded") // Remove the grey loading background
});
