import { Fragment } from "react";
import { format } from "date-fns/format";
import { addDays } from "date-fns/addDays";

import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import Done from "@mui/icons-material/Done";
import CheckCircle from "@mui/icons-material/CheckCircle";
import LocalShipping from "@mui/icons-material/LocalShipping";
import DeliveryDining from "@mui/icons-material/DeliveryDining";

import Delivery from "icons/Delivery";
import PackageBox from "icons/PackageBox";
import FlexBox from "components/flex-box/flex-box";
import { IconAvatar, IconWrapper, Line, StyledAvatar } from "./styles";

interface Props {
  orderDate: Date;
  updatedAt: Date;
  deliverAt?: Date;
  orderStatus: string;
}

const STEP_ICONS = [CheckCircle, PackageBox, LocalShipping, DeliveryDining, Delivery];

const ORDER_STATUS_LIST = [
  "COMPLETE",
  "PROCESSING",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED"
];

const STEP_TITLES = [
  "Order Placed",
  "Order Packaged",
  "Order Shipped",
  "Out for Delivery",
  "Order Delivered"
];

export default function OrderProgress({
  orderStatus,
  orderDate,
  deliverAt,
  updatedAt
}: Props) {
  const statusIndex = ORDER_STATUS_LIST.indexOf(orderStatus);

  return (
    <Card className="p-2 mb-2">
      <IconWrapper>
        {STEP_ICONS.map((Icon, ind) => {
          const title = STEP_TITLES[ind];
          const isActive = ind <= statusIndex;
          const lineActive = ind < statusIndex;

          return (
            <Fragment key={ind}>
              <div className="icon-box">
                <Tooltip arrow placement="top" title={title}>
                  <IconAvatar alt="shipping" isActive={isActive}>
                    <Icon color="inherit" fontSize="medium" />
                  </IconAvatar>
                </Tooltip>

                {isActive && (
                  <StyledAvatar alt="done">
                    <Done color="inherit" sx={{ fontSize: 16 }} />
                  </StyledAvatar>
                )}
              </div>

              {ind < STEP_ICONS.length - 1 && <Line isActive={lineActive} />}
            </Fragment>
          );
        })}
      </IconWrapper>

      <FlexBox justifyContent={{ xs: "center", sm: "flex-end" }}>
        <Typography
          variant="body1"
          sx={{
            p: "0.5rem 1rem",
            textAlign: "center",
            borderRadius: "300px",
            color: "primary.main",
            bgcolor: "primary.light"
          }}
        >
          {(() => {
            switch (orderStatus) {
              case "COMPLETE":
                return (
                  <>
                    Order Placed on{" "}
                    <b>{format(new Date(orderDate), "dd MMMM, yyyy hh:mm a")}</b>
                  </>
                );

              case "PROCESSING":
                return (
                  <>
                    Order Packaged on{" "}
                    <b>{format(new Date(updatedAt), "dd MMMM, yyyy hh:mm a")}</b>
                  </>
                );

              case "SHIPPED":
                return (
                  <>
                    Order Shipped on{" "}
                    <b>{format(new Date(updatedAt), "dd MMMM, yyyy hh:mm a")}</b>
                  </>
                );

              case "DELIVERED":
                return (
                  <>
                    Order Delivered on{" "}
                    <b>{format(new Date(deliverAt!), "dd MMMM, yyyy hh:mm a")}</b>
                  </>
                );

              default:
                return (
                  <>
                    Estimated Delivery Date{" "}
                    <b>{format(addDays(new Date(orderDate), 7), "dd MMMM")}</b>
                  </>
                );
            }
          })()}
        </Typography>
      </FlexBox>
    </Card>
  );
}
