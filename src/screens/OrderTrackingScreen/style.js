import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.colorCream,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 10,
  },
  backBtn: {
    padding: 4,
  },
  backIcon: {
    width: 18,
    height: 18,
  },
  pageTitle: {
    flex: 1,
    marginLeft: 8,
    fontFamily: fonts.fontTitle,
    fontSize: 20,
    fontWeight: "700",
    color: colors.colorDark,
  },
  miniLogo: {
    width: 34,
    height: 34,
  },
  scrollContent: {
    flexGrow: 1,
  },
  mapContainer: {
    height: 290,
    backgroundColor: colors.colorMapGreen,
    overflow: "hidden",
    position: "relative",
  },
  mapImage: {
    width: "100%",
    height: "100%",
  },
  originRow: {
    position: "absolute",
    top: 32,
    left: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  originPin: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.colorYellow,
    borderWidth: 2,
    borderColor: colors.colorRed,
    alignItems: "center",
    justifyContent: "center",
  },
  originLogo: {
    width: 32,
    height: 32,
  },
  originLabelBox: {
    backgroundColor: "rgba(255,255,255,0.88)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  originTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.colorDark,
  },
  originSub: {
    fontSize: 10,
    color: colors.colorGray,
  },
  destPin: {
    position: "absolute",
    bottom: 34,
    right: 78,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.colorWhite,
    borderWidth: 2,
    borderColor: colors.colorRed,
    alignItems: "center",
    justifyContent: "center",
  },
  destArrow: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.colorRed,
  },
  statusCard: {
    flex: 1,
    backgroundColor: colors.colorWhite,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -18,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
    gap: 20,
  },
  statusHeader: {
    gap: 4,
  },
  statusTitle: {
    fontFamily: fonts.fontTitle,
    fontSize: 20,
    fontWeight: "700",
    color: colors.colorDark,
  },
  etaLabel: {
    fontSize: 12,
    color: colors.colorGray,
  },
  etaTime: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.colorRed,
  },
  progressContainer: {
    position: "relative",
    paddingTop: 2,
  },
  progressLineBg: {
    position: "absolute",
    top: 10,
    left: 28,
    right: 28,
    height: 3,
    backgroundColor: colors.colorLightGray,
  },
  progressLineActive: {
    position: "absolute",
    top: 10,
    left: 28,
    width: "62%",
    height: 3,
    backgroundColor: colors.colorRed,
  },
  stepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stepItem: {
    alignItems: "center",
    width: 72,
    gap: 6,
  },
  stepDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  stepDotDone: {
    backgroundColor: colors.colorRed,
  },
  stepDotPending: {
    backgroundColor: colors.colorLightGray,
  },
  stepLabel: {
    fontSize: 11,
    color: colors.colorDark,
    textAlign: "center",
  },
  courierSection: {
    gap: 10,
  },
  courierHeading: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.colorDark,
  },
  courierRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  courierLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  courierAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.colorSoftYellow,
    alignItems: "center",
    justifyContent: "center",
  },
  courierInitials: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.colorRed,
  },
  courierName: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.colorDark,
  },
  courierRating: {
    fontSize: 12,
    color: colors.colorGray,
  },
  chatBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.colorRed,
    alignItems: "center",
    justifyContent: "center",
  },
  phoneIcon: {
    width: 20,
    height: 20,
  },
  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.colorPaleYellow,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  detailsBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.colorDark,
  },
  detailsArrow: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.colorRed,
  },
  orderSummaryBox: {
    backgroundColor: colors.colorCream,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.colorBorder,
    gap: 4,
  },
  orderSummaryText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.colorDark,
  },
  orderSummarySub: {
    fontSize: 12,
    color: colors.colorGray,
  },
});
