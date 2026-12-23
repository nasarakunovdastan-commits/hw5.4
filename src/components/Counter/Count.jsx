import classes from './Counter.module.css'

export const Count = ({count}) => {
    return(
        <div className={classes.counter__value}>
            {count}
        </div>
    )
}